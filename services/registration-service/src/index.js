const express = require('express');
const cors = require('cors');
const registrationController = require('./controllers/registration.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

app.use('/registration', registrationController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'registration-service' });
});

app.listen(PORT, () => {
  console.log(`Registration Service running on port ${PORT}`);
});
