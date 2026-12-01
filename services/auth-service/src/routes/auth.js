//Create middleware auth route
const express = require('express');
const router = express.Router();

router.get('/auth', (req, res, next) => {
    res.json({ message: 'The very first Kiwi logistic is built!' });
});

module.exports = router;