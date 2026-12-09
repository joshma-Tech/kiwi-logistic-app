// 1. Load .env FIRST (before anything reads process.env)
require('dotenv').config();

// 2. Bring in the pool (path goes up out of scripts/, into src/db/) and bcryptjs
const pool = require('../src/db/pool');
const bcrypt = require('bcryptjs');

// 3. Put the seed user's details in variables:
const userName = 'kaise';
const userEmail = 'kaise@kiwi.logistic.nz'
const userRole = 'supervisor';

// 4. Create a main function and be ready to insert values into "user" table
async function main() {
    const hasedPwd = await bcrypt.hash(process.env.SEED_USER_PASSWORD, 10);
    const result = await pool.query(`INSERT INTO "user"
                                        (name, email, role, password)
                                    VALUES
                                        ($1, $2, $3, $4)
                                    ON CONFLICT (email) DO NOTHING`, [userName, userEmail, userRole, hasedPwd]);

    if (result.rowCount === 1) {
        console.log(`This ${userEmail} is not exist!`);
    } else {
        console.log(`This ${userEmail} is already exist"`);
    }
}

// 5. Call main(). Catch any error and console.error it.
main()
    .catch((err) => console.error(err))
    .finally(() => pool.end());