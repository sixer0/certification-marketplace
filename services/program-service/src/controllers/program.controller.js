const express = require('express');
const router = express.Router();
const programService = require('../services/program.service');

router.get('/programs', async (req, res) => {
  try {
    const programs = await programService.getAllPrograms();
    res.json(programs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/programs/:id', async (req, res) => {
  try {
    const program = await programService.getProgramById(req.params.id);
    if (!program) return res.status(404).json({ error: 'Program not found' });
    res.json(program);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/programs', async (req, res) => {
  try {
    const id = await programService.createProgram(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/schedules', async (req, res) => {
  try {
    const id = await programService.scheduleProgram(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/schemes', async (req, res) => {
  try {
    const schemes = await programService.getSchemes();
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
