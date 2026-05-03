const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/auth.js');
const auth = require('../middleware/auth.js');

// Auth routes
router.post('/register', register);
router.post('/login', login);

// Protected route (test)
router.get('/profile', auth, (req, res) => {
  res.json({
    message: 'Welcome to your profile',
    user: req.user
  });
});

module.exports = router;

