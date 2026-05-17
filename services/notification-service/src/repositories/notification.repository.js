const db = require('../config/db');

class NotificationRepository {
  async createNotification(data) {
    const [result] = await db.execute(
      'INSERT INTO notifications (user_id, template_id, status) VALUES (?, ?, ?)',
      [data.userId, data.templateId, data.status || 'pending']
    );
    return result.insertId;
  }

  async updateStatus(id, status) {
    await db.execute('UPDATE notifications SET status = ? WHERE id = ?', [status, id]);
  }

  async logDelivery(notificationId, channel, response) {
    await db.execute(
      'INSERT INTO notification_logs (notification_id, channel, provider_response) VALUES (?, ?, ?)',
      [notificationId, channel, response]
    );
  }

  async findTemplateByName(name) {
    const [rows] = await db.execute('SELECT * FROM notification_templates WHERE template_name = ?', [name]);
    return rows[0];
  }

  async getNotificationById(id) {
    const [rows] = await db.execute('SELECT * FROM notifications WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = new NotificationRepository();
