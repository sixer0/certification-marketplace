const express = require('express');
const cors = require('cors');
const programController = require('./controllers/program.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

app.use('/programs', programController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'program-service' });
});

app.listen(PORT, () => {
  console.log(`Program Service running on port ${PORT}`);
});
