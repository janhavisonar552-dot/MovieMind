const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    saveSearchHistory,
    getSearchHistory,
    deleteSearchHistory
} = require('../controllers/searchHistoryController');

// Save Search History
router.post('/save', protect, saveSearchHistory);

// Get Search History
router.get('/', protect, getSearchHistory);

// Delete Search History
router.delete('/:id', protect, deleteSearchHistory);

module.exports = router;