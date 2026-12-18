const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function login(req, res, next) {

    const { email, password } = req.body;

    //Check if message or password is invalid
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required!" });
    }

    // Check if user's email is not valid
    const user = await User.findByEmail(email);
    if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    // Check if user's password is not valid
    const verifyPwd = await bcrypt.compare(password, user.password);
    if (!verifyPwd) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    // Sign the JWT tokens. For SECURITY issue, never sign user.password include hashed here!!!
    const token = jwt.sign(
        {
            user_id: user.user_id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.status(200).json({
        message: 'login successful',
        token: token,
        user: { user_id: user.user_id, name: user.name, email: user.email, role: user.role }
    });
}

function me(req, res) {
    const { user_id, role } = req.user;

    return res.status(200).json({
        user: {
            user_id: user_id,
            role: role
        }
    });
}

module.exports = { login, me };