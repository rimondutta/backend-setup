const express = require('express');

const app = express();

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}));


//simple route
app.get('/', (req, res)=>{
    res.status(200).send('hello from server');

});

module.exports = app;

