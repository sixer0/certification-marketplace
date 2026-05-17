const nodemailer = require('nodemailer');
const axios = require('axios');

class NotificationAdapter {
  async sendEmail(to, subject, body) {
    console.log(`[EmailAdapter] Sending email to ${to}: ${subject}`);
    // In a real scenario, configure with actual SMTP settings
    // const transporter = nodemailer.createTransport({ ... });
    // await transporter.sendMail({ from: 'no-reply@platform.com', to, subject, text: body });
    return { success: true, message: 'Email sent successfully' };
  }

  async sendWhatsApp(to, body) {
    console.log(`[WhatsAppAdapter] Sending WA to ${to}: ${body}`);
    // In a real scenario, call the WA Gateway API
    // const response = await axios.post('https://wa-gateway.com/send', { to, message: body });
    return { success: true, message: 'WhatsApp sent successfully' };
  }
}

module.exports = new NotificationAdapter();
