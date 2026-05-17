const express = require('express');
const router = express.Router();
const userService = require('../services/user.service');

router.get('/profile/:userId', async (req, res) => {
  try {
    const profile = await userService.getParticipantProfile(req.params.userId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/profile/:userId', async (req, res) => {
  try {
    const result = await userService.updateParticipantProfile(req.params.userId, req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/memberships/:userId', async (req, res) => {
  try {
    const memberships = await userService.getUserMemberships(req.params.userId);
    res.json(memberships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
