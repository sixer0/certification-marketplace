const db = require('../config/db');

class DocumentRepository {
  async createDocument(data) {
    const { file_name, file_path, mime_type, size_bytes, owner_id, category } = data;
    const [result] = await db.execute(
      'INSERT INTO documents (file_name, file_path, mime_type, size_bytes, owner_id, category) VALUES (?, ?, ?, ?, ?, ?)',
      [file_name, file_path, mime_type, size_bytes, owner_id, category]
    );
    return result.insertId;
  }

  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM documents WHERE id = ?', [id]);
    return rows[0];
  }

  async logAccess(documentId, userId) {
    await db.execute(
      'INSERT INTO document_access_logs (document_id, user_id) VALUES (?, ?)',
      [documentId, userId]
    );
  }
}

module.exports = new DocumentRepository();
