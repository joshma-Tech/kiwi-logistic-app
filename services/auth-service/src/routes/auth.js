//Create middleware auth route
const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);
    res.status(200).json({ message: 'login received', email });
});

module.exports = router;