const User = require('../models/User');

//Create auth router
const express = require('express');
const router = express.Router();

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    console.log(email);
    const user = await User.findByEmail(email);
    res.status(200).json({ message: 'login received', found: user !== undefined });
});

module.exports = router;