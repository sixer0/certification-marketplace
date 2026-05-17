const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const certRepo = require('../repositories/certificate.repository');

class CertificateService {
  async generateCertificate(userData) {
    const certNumber = `CERT-${uuidv4().split('-')[0].toUpperCase()}-${Date.now().toString().slice(-4)}`;
    const certId = uuidv4();
    const verificationUrl = `http://localhost:8080/certificates/verify/${certNumber}`;
    
    // Generate QR Code as DataURL
    const qrDataUrl = await QRCode.toDataURL(verificationUrl);

    // Setup file path (in a real scenario, this would be a NAS/S3)
    const fileName = `${certNumber}.pdf`;
    const filePath = path.join(__dirname, '../../storage/certificates', fileName);
    
    // Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const doc = new PDFDocument({ layout: 'landscape', size: 'A4' });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Basic Certificate Template
    doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).stroke();
    
    doc.fontSize(40).text('CERTIFICATE OF COMPLETION', { align: 'center' });
    doc.moveDown();
    doc.fontSize(20).text('This is to certify that', { align: 'center' });
    doc.moveDown();
    doc.fontSize(30).text(userData.name, { align: 'center', underline: true });
    doc.moveDown();
    doc.fontSize(20).text(`has successfully completed the program:`, { align: 'center' });
    doc.fontSize(25).text(userData.programName, { align: 'center' });
    doc.moveDown();
    doc.fontSize(15).text(`Certificate Number: ${certNumber}`, { align: 'center' });
    doc.text(`Issue Date: ${new Date().toLocaleDateString()}`, { align: 'center' });

    // Add QR Code
    doc.image(qrDataUrl, 50, doc.page.height - 150, { width: 100 });
    doc.fontSize(10).text('Scan to verify authenticity', 50, doc.page.height - 40);

    doc.end();

    await new Promise((resolve) => stream.on('finish', resolve));

    // Save to DB
    await certRepo.createCertificate({
      certificate_number: certNumber,
      user_id: userData.userId,
      program_id: userData.programId,
      issue_date: new Date(),
      file_path: filePath,
      status: 'issued'
    });

    // Trigger Notification
    try {
      await axios.post('http://notification-service:8084/notify/send', {
        userId: userData.userId,
        templateName: 'CERT_ISSUED',
        params: {
          name: userData.name,
          program: userData.programName,
          email: userData.email,
          phone: userData.phone
        },
        channel: 'whatsapp'
      });
    } catch (error) {
      console.error('Notification failed:', error.message);
    }

    return { certNumber, filePath };
  }

  async verifyCertificate(certNumber, ip) {
    const cert = await certRepo.findByNumber(certNumber);
    if (!cert) {
      throw new Error('Certificate not found or invalid');
    }

    await certRepo.logVerification(cert.id, ip);
    return {
      valid: true,
      user_id: cert.user_id,
      program_id: cert.program_id,
      issue_date: cert.issue_date
    };
  }
}

module.exports = new CertificateService();
