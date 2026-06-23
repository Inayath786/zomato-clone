// src/index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authroutes.js');
const errorHandler = require('./middlewares/errorhandler.js');

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/authdb")
  .then(() => console.log('MongoDB connected'))
  .catch(err => { console.error(err); process.exit(1); });

app.use('/auth', authRoutes);

app.get('/health', (req,res) => res.json({ status: 'ok' }));
app.use(errorHandler);

const PORT =  4000;
app.listen(PORT, () => console.log(`Auth Service running on 4000`));
