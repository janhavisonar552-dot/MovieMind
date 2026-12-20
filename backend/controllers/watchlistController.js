const Watchlist = require('../models/Watchlist');

// Add Movie to Watchlist
const addToWatchlist = async (req, res) => {
    try {
        const { movieId, title, posterPath, releaseDate } = req.body;

        if (!movieId || !title) {
            return res.status(400).json({
                success: false,
                message: 'Movie ID and title are required.'
            });
        }

        const existingMovie = await Watchlist.findOne({
            user: req.user._id,
            movieId
        });

        if (existingMovie) {
            return res.status(409).json({
                success: false,
                message: 'Movie is already in your watchlist.'
            });
        }

        const movie = await Watchlist.create({
            user: req.user._id,
            movieId,
            title: title.trim(),
            posterPath: posterPath || null,
            releaseDate: releaseDate || ''
        });

        return res.status(201).json({
            success: true,
            message: 'Movie added to watchlist successfully!',
            movie
        });

    } catch (error) {
        console.error('Add Watchlist Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to add movie to watchlist.'
        });
    }
};

// Get User Watchlist
const getWatchlist = async (req, res) => {
    try {
        const movies = await Watchlist.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalMovies: movies.length,
            movies
        });

    } catch (error) {
        console.error('Get Watchlist Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch watchlist.'
        });
    }
};

// Remove Movie from Watchlist
const removeFromWatchlist = async (req, res) => {
    try {
        const { movieId } = req.params;

        const movie = await Watchlist.findOneAndDelete({
            user: req.user._id,
            movieId: Number(movieId)
        });

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: 'Movie not found in your watchlist.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Movie removed from watchlist successfully!'
        });

    } catch (error) {
        console.error('Remove Watchlist Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to remove movie from watchlist.'
        });
    }
};

module.exports = {
    addToWatchlist,
    getWatchlist,
    removeFromWatchlist
};