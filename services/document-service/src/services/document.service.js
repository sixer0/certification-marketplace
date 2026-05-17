const documentRepository = require('../repositories/document.repository');
const fs = require('fs');
const path = require('path');

class DocumentService {
  async uploadDocument(file, ownerId, category) {
    const fileName = `${Date.now()}-${file.originalname}`;
    const storageDir = path.join('/storage', category);

    if (!fs.existsSync(storageDir)) {
      fs.mkdirSync(storageDir, { recursive: true });
    }

    const filePath = path.join(storageDir, fileName);

    // In a real implementation, we would use a stream to write the file to the NAS/Volume
    // For this MVP, we simulate the write
    fs.writeFileSync(filePath, file.buffer);

    const docId = await documentRepository.createDocument({
      file_name: fileName,
      file_path: filePath,
      mime_type: file.mimetype,
      size_bytes: file.size,
      owner_id: ownerId,
      category: category
    });

    return { docId, filePath };
  }

  async getDocument(docId, userId) {
    const doc = await documentRepository.findById(docId);
    if (!doc) throw new Error('Document not found');

    await documentRepository.logAccess(docId, userId);
    return doc;
  }
}

module.exports = new DocumentService();
