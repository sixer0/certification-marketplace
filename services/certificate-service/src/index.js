const express = require('express');
const cors = require('cors');
require('dotenv').config();
const certController = require('./controllers/certificate.controller');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/certificates/generate', (req, res) => certController.generate(req, res));
app.get('/certificates/verify/:certNumber', (req, res) => certController.verify(req, res));
app.get('/certificates/track/:certNumber', (req, res) => certController.track(req, res));

const PORT = process.env.PORT || 8083;
app.listen(PORT, () => {
  console.log(`Certificate Service running on port ${PORT}`);
});
