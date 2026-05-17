const db = require('../config/db');

class UserRepository {
  async getProfile(userId) {
    const [rows] = await db.execute(
      'SELECT * FROM participant_profiles WHERE user_id = ?',
      [userId]
    );
    return rows[0];
  }

  async updateProfile(userId, profileData) {
    const { full_name, nik, birth_date, gender, phone, address } = profileData;
    await db.execute(
      'UPDATE participant_profiles SET full_name = ?, nik = ?, birth_date = ?, gender = ?, phone = ?, address = ? WHERE user_id = ?',
      [full_name, nik, birth_date, gender, phone, address, userId]
    );
    return { success: true };
  }

  async getMemberships(userId) {
    const [rows] = await db.execute(
      'SELECT om.*, o.name as org_name FROM org_memberships om JOIN organizations o ON om.org_id = o.id WHERE om.user_id = ?',
      [userId]
    );
    return rows;
  }

  async addMembership(userId, orgId, role) {
    await db.execute(
      'INSERT INTO org_memberships (user_id, org_id, role) VALUES (?, ?, ?)',
      [userId, orgId, role]
    );
    return { success: true };
  }
}

module.exports = new UserRepository();
