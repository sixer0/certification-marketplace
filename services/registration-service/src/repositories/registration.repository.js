const db = require('../config/db');

class RegistrationRepository {
  async createRegistration(data) {
    const { user_id, program_id, status } = data;
    const [result] = await db.execute(
      'INSERT INTO registrations (user_id, program_id, status) VALUES (?, ?, ?)',
      [user_id, program_id, status || 'draft']
    );
    return result.insertId;
  }

  async updateStatus(registrationId, status) {
    await db.execute(
      'UPDATE registrations SET status = ? WHERE id = ?',
      [status, registrationId]
    );
    return { success: true };
  }

  async findByUserIdAndProgram(userId, programId) {
    const [rows] = await db.execute(
      'SELECT * FROM registrations WHERE user_id = ? AND program_id = ?',
      [userId, programId]
    );
    return rows[0];
  }

  async findPendingVerifications() {
    const [rows] = await db.execute(
      'SELECT * FROM registrations WHERE status = "submitted"'
    );
    return rows;
  }
}

module.exports = new RegistrationRepository();
