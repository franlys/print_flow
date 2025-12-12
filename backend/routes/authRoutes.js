const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);

// Verification route for frontend protection
router.get('/verify-admin', protect, admin, (req, res) => {
    res.status(200).json({ role: 'admin' });
});

module.exports = router;
