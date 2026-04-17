// App1.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const DB = require('./dB/db');
const userData = require('./Model/userdata');
const Emergency = require('./Model/Emergency');

const App1 = express();

// Middlewares
App1.use(cors());
App1.use(express.json());

// Routes (Example)
// const userRoutes = require('./Routes/userRoutes');
// App1.use('/api/users', userRoutes);

module.exports = App1;
