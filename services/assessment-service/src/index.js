const express = require('express');
const cors = require('cors');
const assessmentController = require('./controllers/assessment.controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3007;

app.use(cors());
app.use(express.json());

app.use('/assessments', assessmentController);

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'assessment-service' });
});

app.listen(PORT, () => {
  console.log(`Assessment Service running on port ${PORT}`);
});
