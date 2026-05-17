const express = require('express');
const cors = require('cors');
require('dotenv').config();
const notificationController = require('./controllers/notification.controller');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/notify/send', (req, res) => notificationController.send(req, res));
app.post('/notify/broadcast', (req, res) => notificationController.broadcast(req, res));

const PORT = process.env.PORT || 8084;
app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});
