const db = require('../config/db');

class ProgramRepository {
  async findAllPrograms() {
    const [rows] = await db.execute(
      'SELECT p.*, s.name as scheme_name FROM programs p JOIN schemes s ON p.scheme_id = s.id'
    );
    return rows;
  }

  async findProgramById(id) {
    const [rows] = await db.execute('SELECT * FROM programs WHERE id = ?', [id]);
    return rows[0];
  }

  async createProgram(programData) {
    const { scheme_id, title, description, duration_days, quota, status } = programData;
    const [result] = await db.execute(
      'INSERT INTO programs (scheme_id, title, description, duration_days, quota, status) VALUES (?, ?, ?, ?, ?, ?)',
      [scheme_id, title, description, duration_days, quota, status]
    );
    return result.insertId;
  }

  async createSchedule(scheduleData) {
    const { program_id, start_date, end_date, instructor_id, location } = scheduleData;
    const [result] = await db.execute(
      'INSERT INTO schedules (program_id, start_date, end_date, instructor_id, location) VALUES (?, ?, ?, ?, ?)',
      [program_id, start_date, end_date, instructor_id, location]
    );
    return result.insertId;
  }

  async findSchemes() {
    const [rows] = await db.execute('SELECT * FROM schemes');
    return rows;
  }
}

module.exports = new ProgramRepository();
