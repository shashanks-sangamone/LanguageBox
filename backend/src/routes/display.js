const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/send', auth, async (req, res) => {
  try {
    const { deviceId, word } = req.body;
    res.json({ message: 'Word sent to device', word });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send word' });
  }
});

router.post('/start', auth, async (req, res) => {
  try {
    const sessionId = Date.now();
    res.json({ message: 'Class session started', sessionId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to start class' });
  }
});

router.post('/stop', auth, async (req, res) => {
  try {
    res.json({ message: 'Class session ended' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to stop class' });
  }
});

router.get('/status/:deviceId', async (req, res) => {
  try {
    res.json({ status: 'online', currentWord: '', language: 'ENG' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get status' });
  }
});

module.exports = router;
