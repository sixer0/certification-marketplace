const db = require('../config/db');

class PaymentRepository {
  async createInvoice(data) {
    const { registration_id, amount, currency, due_date } = data;
    const [result] = await db.execute(
      'INSERT INTO invoices (registration_id, amount, currency, due_date) VALUES (?, ?, ?, ?)',
      [registration_id, amount, currency, due_date]
    );
    return result.insertId;
  }

  async updateInvoiceStatus(invoiceId, status) {
    await db.execute(
      'UPDATE invoices SET status = ? WHERE id = ?',
      [status, invoiceId]
    );
    return { success: true };
  }

  async createPayment(data) {
    const { invoice_id, payment_method, transaction_id, amount_paid, status } = data;
    const [result] = await db.execute(
      'INSERT INTO payments (invoice_id, payment_method, transaction_id, amount_paid, status) VALUES (?, ?, ?, ?, ?)',
      [invoice_id, payment_method, transaction_id, amount_paid, status]
    );
    return result.insertId;
  }

  async findInvoiceByRegistration(registrationId) {
    const [rows] = await db.execute(
      'SELECT * FROM invoices WHERE registration_id = ?',
      [registrationId]
    );
    return rows[0];
  }
}

module.exports = new PaymentRepository();
