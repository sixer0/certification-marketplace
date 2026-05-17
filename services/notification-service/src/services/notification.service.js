const notificationRepo = require('../repositories/notification.repository');
const adapter = require('./adapter');

class NotificationService {
  async sendNotification(userId, templateName, params, channel = 'email') {
    const template = await notificationRepo.findTemplateByName(templateName);
    if (!template) {
      throw new Error(`Template ${templateName} not found`);
    }

    // Create notification record
    const notificationId = await notificationRepo.createNotification({
      userId,
      templateId: template.id,
      status: 'pending'
    });

    // Replace placeholders in template body
    let body = template.body;
    for (const [key, value] of Object.entries(params)) {
      body = body.replace(`{{${key}}}`, value);
    }

    let result;
    try {
      if (channel === 'email') {
        result = await adapter.sendEmail(params.email || 'user@example.com', template.subject, body);
      } else if (channel === 'whatsapp') {
        result = await adapter.sendWhatsApp(params.phone || '08123456789', body);
      }

      await notificationRepo.updateStatus(notificationId, 'sent');
      await notificationRepo.logDelivery(notificationId, channel, JSON.stringify(result));
    } catch (error) {
      await notificationRepo.updateStatus(notificationId, 'failed');
      await notificationRepo.logDelivery(notificationId, channel, error.message);
      throw error;
    }

    return { notificationId, success: true };
  }

  async broadcast(userIds, templateName, params) {
    const results = [];
    for (const userId of userIds) {
      try {
        const res = await this.sendNotification(userId, templateName, params, 'email');
        results.push({ userId, status: 'sent', id: res.notificationId });
      } catch (error) {
        results.push({ userId, status: 'failed', error: error.message });
      }
    }
    return results;
  }
}

module.exports = new NotificationService();
