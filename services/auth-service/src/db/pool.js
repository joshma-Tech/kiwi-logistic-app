const { Pool } = require('pg');
require('dotenv').config();
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

module.exports = pool;

pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        // what do you want to happen if something goes wrong? (hint: log the error)
        console.log('connection to kiwi_auth_db error');
    } else {
        // what do you want to happen if it works? (hint: log res.rows)
        console.log('connect to kiwi_auth_db success');
    }
});