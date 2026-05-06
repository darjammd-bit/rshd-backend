// routes/auth.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Test route (optional)
router.get('/', (req, res) => {
    res.send('✅ Auth route is working');
});

// Authentication routes
router.post('/register', register);
//router.post("/register", authController.register);
router.post('/login', login);

module.exports = router;
