const SearchHistory = require('../models/SearchHistory');

// Save Search History
const saveSearchHistory = async (req, res) => {
    try {
        const { memory, results } = req.body;

        if (!memory) {
            return res.status(400).json({
                success: false,
                message: 'Search memory is required.'
            });
        }

        const history = await SearchHistory.create({
            user: req.user._id,
            memory: memory.trim(),
            results: results || [],
            totalResults: results?.length || 0
        });

        return res.status(201).json({
            success: true,
            message: 'Search history saved successfully!',
            history
        });

    } catch (error) {
        console.error('Save History Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to save search history.'
        });
    }
};

// Get User Search History
const getSearchHistory = async (req, res) => {
    try {
        const history = await SearchHistory.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalSearches: history.length,
            history
        });

    } catch (error) {
        console.error('Get History Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch search history.'
        });
    }
};

// Delete Search History
const deleteSearchHistory = async (req, res) => {
    try {
        const history = await SearchHistory.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!history) {
            return res.status(404).json({
                success: false,
                message: 'Search history not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Search history deleted successfully!'
        });

    } catch (error) {
        console.error('Delete History Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to delete search history.'
        });
    }
};

module.exports = {
    saveSearchHistory,
    getSearchHistory,
    deleteSearchHistory
};