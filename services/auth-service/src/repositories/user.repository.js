const db = require('../config/db');

class UserRepository {
  async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  async create(userData) {
    const { email, password, name, roleId } = userData;
    const [result] = await db.execute(
      'INSERT INTO users (email, password, name, role_id) VALUES (?, ?, ?, ?)',
      [email, password, name, roleId]
    );
    return result.insertId;
  }

  async findById(id) {
    const [rows] = await db.execute(
      'SELECT u.*, r.name as role_name FROM users u JOIN roles r ON u.role_id = r.id WHERE u.id = ?',
      [id]
    );
    return rows[0];
  }

  async findRoleById(roleId) {
    const [rows] = await db.execute('SELECT * FROM roles WHERE id = ?', [roleId]);
    return rows[0];
  }
}

module.exports = new UserRepository();
