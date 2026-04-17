require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const authRoutes = require('./routes/auth');
const deviceRoutes = require('./routes/devices');
const listRoutes = require('./routes/lists');
const displayRoutes = require('./routes/display');
const historyRoutes = require('./routes/history');
const subscriptionRoutes = require('./routes/subscription');
const wordRoutes = require('./routes/words');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/display', displayRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/subscription', subscriptionRoutes);
app.use('/api/words', wordRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'language_box',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.locals.pool = pool;

pool.getConnection()
  .then(conn => {
    console.log('Connected to MySQL database');
    conn.release();
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MySQL connection error:', err);
    process.exit(1);
  });

module.exports = app;
