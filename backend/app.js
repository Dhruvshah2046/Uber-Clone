const dotenv = require('dotenv');
dotenv.config(); // Loads environment variables from your .env file

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());


app.get('/',(req,res) => {
    res.send("hello world");
});

module.exports = app;