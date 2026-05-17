const reportingRepo = require('../repositories/reporting.repository');

class ReportingService {
  async getDashboardData() {
    const kpis = await reportingRepo.getGlobalKPIs();
    const revenueTrend = await reportingRepo.getRevenueTrend();
    const programPerf = await reportingRepo.getProgramPerformance();

    return {
      summary: {
        totalParticipants: kpis.totalParticipants.count || 0,
        totalRevenue: kpis.totalRevenue.total || 0,
        completionRate: kpis.completionRate.rate || 0,
        activePrograms: kpis.activePrograms.count || 0
      },
      charts: {
        revenueTrend,
        programPerformance: programPerf
      }
    };
  }

  async exportToExcel(data, filename) {
    console.log(`[ExportService] Exporting data to Excel: ${filename}`);
    // Implementation would use exceljs to generate a buffer/file
    return { success: true, filePath: `/exports/${filename}.xlsx` };
  }

  async exportToPDF(data, filename) {
    console.log(`[ExportService] Exporting data to PDF: ${filename}`);
    // Implementation would use jspdf or a template engine
    return { success: true, filePath: `/exports/${filename}.pdf` };
  }
}

module.exports = new ReportingService();
