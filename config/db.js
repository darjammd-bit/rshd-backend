// config/db.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,           // postgres
  host: process.env.DB_HOST || 'localhost', // optional
  database: process.env.DB_NAME,       // rshd_db
  password: process.env.DB_PASSWORD,   // must match .env
  port: parseInt(process.env.DB_PORT, 10) || 5432,
});

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL');
});

pool.on('error', (err) => {
  console.error('PostgreSQL pool error:', err.message);
});

module.exports = pool;

