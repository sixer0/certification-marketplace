const paymentRepository = require('../repositories/payment.repository');

class PaymentService {
  async createInvoice(data) {
    return await paymentRepository.createInvoice(data);
  }

  async processPayment(paymentData) {
    // Simulate Gateway Call (Midtrans/Xendit)
    const isSuccess = Math.random() > 0.2; // 80% success rate simulation

    const paymentId = await paymentRepository.createPayment({
      ...paymentData,
      status: isSuccess ? 'success' : 'failed'
    });

    if (isSuccess) {
      await paymentRepository.updateInvoiceStatus(paymentData.invoice_id, 'paid');
    }

    return { paymentId, status: isSuccess ? 'success' : 'failed' };
  }

  async getInvoiceByRegistration(registrationId) {
    return await paymentRepository.findInvoiceByRegistration(registrationId);
  }
}

module.exports = new PaymentService();
