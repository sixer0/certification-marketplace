const express = require('express');
const cors = require('cors');
const authController = require('./controllers/auth.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/auth', authController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'auth-service' });
});

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});
