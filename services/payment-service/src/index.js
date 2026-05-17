const express = require('express');
const cors = require('cors');
const paymentController = require('./controllers/payment.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3006;

app.use(cors());
app.use(express.json());

app.use('/payments', paymentController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'payment-service' });
});

app.listen(PORT, () => {
  console.log(`Payment Service running on port ${PORT}`);
});
