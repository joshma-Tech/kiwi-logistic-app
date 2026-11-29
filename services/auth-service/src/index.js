require('dotenv').config();
//console.log(process.env.PORT);

const express = require('express');
const app = express();

app.use('/', (req, res, next) => {
    res.send('<h1>The very first Kiwi logistic is build!</h1>');
});

const PORT = process.env.PORT || 4001;
app.listen(4001);