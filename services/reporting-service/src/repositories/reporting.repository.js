const db = require('../config/db');

class ReportingRepository {
  async getGlobalKPIs() {
    // Cross-database queries on the same MySQL cluster
    const queries = {
      totalParticipants: 'SELECT COUNT(*) as count FROM platform_participant_db.participant_profiles',
      totalRevenue: 'SELECT SUM(amount_paid) as total FROM platform_payment_db.payments WHERE status = "success"',
      completionRate: `
        SELECT (COUNT(c.id) * 100 / COUNT(a.id)) as rate 
        FROM platform_assessment_db.assessments a 
        LEFT JOIN platform_certificate_db.certificates c ON a.user_id = c.user_id
      `,
      activePrograms: 'SELECT COUNT(*) as count FROM platform_program_db.programs WHERE status = "active"'
    };

    const results = {};
    for (const [key, sql] of Object.entries(queries)) {
      const [rows] = await db.execute(sql);
      results[key] = rows[0];
    }
    return results;
  }

  async getRevenueTrend() {
    const [rows] = await db.execute(`
      SELECT DATE_FORMAT(payment_date, '%Y-%m') as month, SUM(amount_paid) as revenue 
      FROM platform_payment_db.payments 
      WHERE status = "success" 
      GROUP BY month 
      ORDER BY month ASC
    `);
    return rows;
  }

  async getProgramPerformance() {
    const [rows] = await db.execute(`
      SELECT p.title, COUNT(r.id) as total_reg, 
      (SELECT COUNT(*) FROM platform_certificate_db.certificates c WHERE c.program_id = p.id) as certified
      FROM platform_program_db.programs p
      JOIN platform_registration_db.registrations r ON p.id = r.program_id
      GROUP BY p.id
    `);
    return rows;
  }

  async saveCachedReport(type, data) {
    await db.execute(
      'INSERT INTO cached_reports (report_type, data, created_at) VALUES (?, ?, NOW())',
      [type, JSON.stringify(data)]
    );
  }
}

module.exports = new ReportingRepository();
