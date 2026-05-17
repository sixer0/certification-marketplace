const express = require('express');
const router = express.Router();
const paymentService = require('../services/payment.service');

router.post('/invoice', async (req, res) => {
  try {
    const id = await paymentService.createInvoice(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/process', async (req, res) => {
  try {
    const result = await paymentService.processPayment(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/invoice/:registrationId', async (req, res) => {
  try {
    const invoice = await paymentService.getInvoiceByRegistration(req.params.registrationId);
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
