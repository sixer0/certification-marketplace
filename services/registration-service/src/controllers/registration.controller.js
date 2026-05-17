const express = require('express');
const router = express.Router();
const registrationService = require('../services/registration.service');

router.post('/register', async (req, res) => {
  try {
    const id = await registrationService.register(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/status/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const result = await registrationService.updateRegistrationStatus(req.params.id, status);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/pending', async (req, res) => {
  try {
    const pending = await registrationService.getPendingVerifications();
    res.json(pending);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
