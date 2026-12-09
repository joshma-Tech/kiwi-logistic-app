const pool = require('../db/pool');

class User {

    static async findByEmail(email) {
        const result = await pool.query(`SELECT user_id, name, email, password, role from "user"
                                        WHERE email = $1`, [email]);
        return result.rows[0];
    }
}

module.exports = User;