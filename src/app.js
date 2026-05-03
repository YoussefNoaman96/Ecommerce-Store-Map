const express = require('express');
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

// Import routes
const authRoutes = require('./routes/routes.js');
// Use routes
app.use('/api/auth', authRoutes);


module.exports = app;