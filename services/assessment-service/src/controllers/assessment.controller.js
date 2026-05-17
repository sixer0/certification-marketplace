const express = require('express');
const router = express.Router();
const assessmentService = require('../services/assessment.service');

router.post('/schedule', async (req, res) => {
  try {
    const id = await assessmentService.scheduleAssessment(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/status/:id', async (req, res) => {
  try {
    const result = await assessmentService.setStatus(req.params.id, req.body.status);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/score', async (req, res) => {
  try {
    const id = await assessmentService.recordScore(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/decision', async (req, res) => {
  try {
    const id = await assessmentService.submitDecision(req.body);
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/user/:userId', async (req, res) => {
  try {
    const assessments = await assessmentService.getAssessmentsByUser(req.params.userId);
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
