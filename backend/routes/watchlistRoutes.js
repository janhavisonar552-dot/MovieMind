const express = require('express');
const router = express.Router();

// Import Authentication Middleware
const protect = require('../middleware/authMiddleware');

// Import Watchlist Controller
const {
    addToWatchlist,
    getWatchlist,
    removeFromWatchlist
} = require('../controllers/watchlistController');

// Add Movie to Watchlist
router.post('/add', protect, addToWatchlist);

// Get User Watchlist
router.get('/', protect, getWatchlist);

// Remove Movie from Watchlist
router.delete('/:movieId', protect, removeFromWatchlist);

module.exports = router;