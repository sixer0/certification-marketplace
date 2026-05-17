const db = require('../config/db');

class CertificateRepository {
  async createCertificate(certData) {
    const [result] = await db.execute(
      'INSERT INTO certificates (certificate_number, user_id, program_id, issue_date, expiry_date, file_path, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [certData.certificate_number, certData.user_id, certData.program_id, certData.issue_date, certData.expiry_date, certData.file_path, certData.status || 'issued']
    );
    return result.insertId;
  }

  async findByNumber(certNumber) {
    const [rows] = await db.execute('SELECT * FROM certificates WHERE certificate_number = ?', [certNumber]);
    return rows[0];
  }

  async logVerification(certificateId, ip) {
    await db.execute('INSERT INTO verification_logs (certificate_id, verifier_ip) VALUES (?, ?)', [certificateId, ip]);
  }

  async addSignature(certId, signerId, signatureHash) {
    await db.execute('INSERT INTO signatures (certificate_id, signer_id, signature_hash) VALUES (?, ?, ?)', [certId, signerId, signatureHash]);
  }

  async getCertificateDetails(id) {
    const [rows] = await db.execute('SELECT * FROM certificates WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = new CertificateRepository();
