// =============================================================
// pool.js — PostgreSQL connection pool
// Uses the 'pg' npm package (node-postgres)
// All DB config is read from environment variables (set in
// docker-compose.yml) — never hardcode credentials in code
// =============================================================

const { Pool } = require('pg');

const pool = new Pool({
  host:     process.env.DB_HOST,      // 'db' (the Docker service name)
  port:     process.env.DB_PORT,      // 5432
  user:     process.env.DB_USER,      // 'kiwi_user'
  password: process.env.DB_PASSWORD,  // 'kiwi_pass'
  database: process.env.DB_NAME,      // 'kiwi_logistic_db'
});

// Test the connection when the backend starts
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Failed to connect to PostgreSQL:', err.message);
  } else {
    console.log('✅ Connected to PostgreSQL — kiwi_logistic_db');
    release();
  }
});

module.exports = pool;
