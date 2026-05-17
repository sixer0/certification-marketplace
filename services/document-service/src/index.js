const express = require('express');
const cors = require('cors');
const documentController = require('./controllers/document.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());

app.use('/docs', documentController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'document-service' });
});

app.listen(PORT, () => {
  console.log(`Document Service running on port ${PORT}`);
});
