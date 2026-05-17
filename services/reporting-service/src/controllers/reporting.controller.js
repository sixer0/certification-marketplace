const reportingService = require('../services/reporting.service');

class ReportingController {
  async getDashboard(req, res) {
    try {
      const data = await reportingService.getDashboardData();
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async export(req, res) {
    try {
      const { format, reportType } = req.query;
      if (!format || !reportType) {
        return res.status(400).json({ error: 'Missing format or reportType' });
      }

      const data = await reportingService.getDashboardData();
      let result;
      if (format === 'excel') {
        result = await reportingService.exportToExcel(data, `${reportType}_${Date.now()}`);
      } else if (format === 'pdf') {
        result = await reportingService.exportToPDF(data, `${reportType}_${Date.now()}`);
      } else {
        return res.status(400).json({ error: 'Unsupported format' });
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ReportingController();
