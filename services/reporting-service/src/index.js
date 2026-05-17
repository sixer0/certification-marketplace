const express = require('express');
const cors = require('cors');
require('dotenv').config();
const reportingController = require('./controllers/reporting.controller');
const { authMiddleware, roleMiddleware } = require('./middleware/auth.middleware');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/reports/dashboard', authMiddleware, roleMiddleware('Admin'), (req, res) => reportingController.getDashboard(req, res));
app.get('/reports/export', authMiddleware, roleMiddleware('Admin'), (req, res) => reportingController.export(req, res));

const PORT = process.env.PORT || 8085;
app.listen(PORT, () => {
  console.log(`Reporting Service running on port ${PORT}`);
});
