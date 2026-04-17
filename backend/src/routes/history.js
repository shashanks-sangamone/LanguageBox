const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    res.json({ history: [] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

router.get('/stats', auth, async (req, res) => {
  try {
    res.json({ stats: { totalSessions: 0, totalWords: 0, totalDuration: 0 } });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
