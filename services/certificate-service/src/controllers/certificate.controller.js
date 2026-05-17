const certService = require('../services/certificate.service');

class CertificateController {
  async generate(req, res) {
    try {
      const { userId, programId, name, programName } = req.body;
      if (!userId || !programId || !name || !programName) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const result = await certService.generateCertificate({ userId, programId, name, programName });
      res.status(201).json({
        message: 'Certificate generated successfully',
        certificate_number: result.certNumber,
        file_path: result.filePath
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async verify(req, res) {
    try {
      const { certNumber } = req.params;
      const ip = req.ip;
      const result = await certService.verifyCertificate(certNumber, ip);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async track(req, res) {
    try {
      const { certNumber } = req.params;
      const cert = await certService.verifyCertificate(certNumber, 'system');
      res.status(200).json({ status: 'Valid', details: cert });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new CertificateController();
