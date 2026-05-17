const notificationService = require('../services/notification.service');

class NotificationController {
  async send(req, res) {
    try {
      const { userId, templateName, params, channel } = req.body;
      if (!userId || !templateName || !params) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const result = await notificationService.sendNotification(userId, templateName, params, channel || 'email');
      res.status(201).json({
        message: 'Notification triggered successfully',
        ...result
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async broadcast(req, res) {
    try {
      const { userIds, templateName, params } = req.body;
      if (!userIds || !templateName || !params) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const results = await notificationService.broadcast(userIds, templateName, params);
      res.status(200).json({ results });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new NotificationController();
