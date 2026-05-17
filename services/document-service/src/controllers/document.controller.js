const express = require('express');
const multer = require('multer');
const router = express.Router();
const documentService = require('../services/document.service');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const { ownerId, category } = req.body;
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const result = await documentService.uploadDocument(req.file, ownerId, category);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/document/:id', async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    const doc = await documentService.getDocument(req.params.id, userId);
    res.json(doc);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

module.exports = router;
