const express = require('express');
const router = express.Router();

// Import authentication middleware
const protect = require('../middleware/authMiddleware');

// Get Logged-in User Profile
router.get('/profile', protect, async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'User profile fetched successfully!',
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                createdAt: req.user.createdAt
            }
        });

    } catch (error) {
        console.error('Profile Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch user profile.'
        });
    }
});

module.exports = router;