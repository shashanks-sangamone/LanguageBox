const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const [devices] = await pool.query(
      'SELECT * FROM devices WHERE company_id = ?',
      [req.companyId]
    );
    res.json({ devices });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch devices' });
  }
});

router.post('/register', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const { deviceId, deviceName, languageId, location } = req.body;

    const [existing] = await pool.query(
      'SELECT device_id FROM devices WHERE device_id = ?',
      [deviceId]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Device ID already exists' });
    }

    const date1 = new Date().toISOString().split('T')[0];

    await pool.query(
      'INSERT INTO devices (device_id, device_name, company_id, date1, location, language_id) VALUES (?, ?, ?, ?, ?, ?)',
      [deviceId, deviceName, req.companyId, date1, location || 0, languageId || 'ENG']
    );

    res.status(201).json({ message: 'Device registered' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register device' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const [devices] = await pool.query(
      'SELECT * FROM devices WHERE device_id = ?',
      [req.params.id]
    );

    if (devices.length === 0) {
      return res.status(404).json({ error: 'Device not found' });
    }

    res.json({ device: devices[0] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch device' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const { deviceName, languageId, status } = req.body;

    await pool.query(
      'UPDATE devices SET device_name = ?, language_id = ? WHERE device_id = ?',
      [deviceName, languageId, req.params.id]
    );

    res.json({ message: 'Device updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update device' });
  }
});

router.post('/heartbeat', async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const { deviceId, currentWord } = req.body;

    const [devices] = await pool.query(
      'UPDATE devices SET device_name = device_name WHERE device_id = ?',
      [deviceId]
    );

    res.json({ 
      message: 'Heartbeat received',
      settings: {
        currentWord: currentWord || ''
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Heartbeat failed' });
  }
});

module.exports = router;
