const express = require('express');
const cors = require('cors');
const userController = require('./controllers/user.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

app.use('/users', userController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'user-service' });
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
