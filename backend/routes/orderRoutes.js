const express = require('express');
const router = express.Router();
const {
    createOrderEndpoint, // Optional
    getUserOrders,
    getUserHistory,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// User routes
router.get('/my-queue', protect, getUserOrders);
router.get('/my-history', protect, getUserHistory);

// Admin routes
router.get('/all', protect, admin, getAllOrders);
router.put('/:id/status', protect, admin, updateOrderStatus);

// General create (if needed directly)
// router.post('/', protect, createOrderEndpoint);

module.exports = router;
