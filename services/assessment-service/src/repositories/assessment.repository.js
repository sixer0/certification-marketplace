const db = require('../config/db');

class AssessmentRepository {
  async createAssessment(data) {
    const { program_id, user_id, scheduled_date } = data;
    const [result] = await db.execute(
      'INSERT INTO assessments (program_id, user_id, scheduled_date) VALUES (?, ?, ?)',
      [program_id, user_id, scheduled_date]
    );
    return result.insertId;
  }

  async updateAssessmentStatus(id, status) {
    await db.execute('UPDATE assessments SET status = ? WHERE id = ?', [status, id]);
    return { success: true };
  }

  async saveScore(scoreData) {
    const { assessment_id, competency_name, score, is_competent, assessor_id, notes } = scoreData;
    const [result] = await db.execute(
      'INSERT INTO assessment_scores (assessment_id, competency_name, score, is_competent, assessor_id, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [assessment_id, competency_name, score, is_competent, assessor_id, notes]
    );
    return result.insertId;
  }

  async saveDecision(data) {
    const { assessment_id, final_decision, reviewer_id } = data;
    const [result] = await db.execute(
      'INSERT INTO assessment_decisions (assessment_id, final_decision, reviewer_id) VALUES (?, ?, ?)',
      [assessment_id, final_decision, reviewer_id]
    );
    return result.insertId;
  }

  async findByUserId(userId) {
    const [rows] = await db.execute('SELECT * FROM assessments WHERE user_id = ?', [userId]);
    return rows;
  }

  async getAssessmentById(id) {
    const [rows] = await db.execute('SELECT * FROM assessments WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = new AssessmentRepository();
