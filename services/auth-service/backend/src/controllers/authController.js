const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function login(req, res) {
    const { email, password } = req.body;

    //Check if message
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required!' });
    }

    // Check if user's email is not valid
    const user = await User.findByEmail(email);
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if user's password is not valid
    const verifyPwd = await bcrypt.compare(password, user.password);
    if (!verifyPwd) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.status(200).json({
        message: 'login successful',
        user: { user_id: user.user_id, name: user.name, email: user.email, role: user.role }
    });
}

module.exports = { login };