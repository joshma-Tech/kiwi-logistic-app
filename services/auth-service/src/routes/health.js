const express = require('express');
const router = express.Router();

router.get('/health', (req, res, next) => {
    res.json({ status: 'okay' });
});

//Testing purpose with boom URL
// router.get('/boom', (req, res) => {
//     throw new Error('Test explosion');
// });

module.exports = router;