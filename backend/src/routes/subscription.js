const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/plans', (req, res) => {
  res.json({
    plans: [
      { id: '1year', name: '1 Year', price: 99, features: ['Full device control', 'Unlimited lists'] },
      { id: '3year', name: '3 Years', price: 249, features: ['Full device control', 'Unlimited lists', 'Priority support'] }
    ]
  });
});

router.post('/activate', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const { deviceId, plan, language } = req.body;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setFullYear(endDate.getFullYear() + (plan === '3year' ? 3 : 1));

    const [planResult] = await pool.query('SELECT id FROM plans WHERE plan_name LIKE ?', [`%${plan}%`]);
    const planId = planResult[0]?.id || 1;

    await pool.query(
      'INSERT INTO subscription (subscription_start, subscription_ends, transaction_id, device_id, status, plan_id) VALUES (?, ?, ?, ?, ?, ?)',
      [startDate, endDate, `txn_${Date.now()}`, deviceId, 1, planId]
    );

    res.json({ message: 'Subscription activated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to activate subscription' });
  }
});

router.get('/status', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const [subscriptions] = await pool.query(
      `SELECT s.*, d.device_name FROM subscription s JOIN devices d ON s.device_id = d.device_id WHERE s.status = 1 AND s.subscription_ends > NOW()`
    );
    res.json({ subscriptions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch subscription status' });
  }
});

module.exports = router;
