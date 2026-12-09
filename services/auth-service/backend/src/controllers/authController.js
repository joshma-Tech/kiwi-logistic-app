const User = require('../models/User');

async function login(req, res) {
    const { email, password } = req.body;
    console.log(email);
    const user = await User.findByEmail(email);
    res.status(200).json({ message: 'login received', found: user !== undefined });
}

module.exports = { login };