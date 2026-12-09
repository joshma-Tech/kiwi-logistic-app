require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

//Import routers
const healthRouter = require('./routes/health');
const authRouter = require('./routes/auth.routes');

//Make use of routers
app.use(healthRouter);
app.use(authRouter);

//Handling error if the page does exist, otherwise it warns 404.
app.use((req, res) => {
    res.status(404).json({ message: 'This page is not found' });
    console.log(`The ${req.originalUrl} is not found`);
});

// app.use( a function with EXACTLY 4 arguments: (err, req, res, next) )
//   → console.error the err          (full details for YOU, in the terminal)
//   → res.status(500).json({ message: 'Something went wrong' })   (short, for the visitor)

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'something went wrong' });
});

//Pluggin listen PORTS
const authPORT = process.env.PORT || 4001;
app.listen(authPORT, () => {
    console.log(`auth-service running on http://localhost:${authPORT}`)
});