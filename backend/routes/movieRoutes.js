const express = require('express');

const router = express.Router();

// Import TMDB Service
const {
    searchMoviesByKeywords,
    getMovieDetails,
    getSimilarMovies
} = require('../services/tmdbService');

// Import Keyword Service
const { extractKeywords } = require('../services/keywordService');

// Search Movies
router.post('/search', async (req, res) => {
    try {
        const { memory } = req.body;

        if (!memory || !memory.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please describe the movie you remember.'
            });
        }

        // Extract important keywords
        const keywords = extractKeywords(memory);

        console.log('Extracted Keywords:', keywords);

        // Search movies using TMDB
        const movies = await searchMoviesByKeywords(keywords, memory);

        res.status(200).json({
            success: true,
            message: 'Movies found successfully!',
            totalResults: movies.length,
            keywords: keywords,
            results: movies
        });

    } catch (error) {
        console.error('Movie Search Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to search movies.',
            error: error.message
        });
    }
});

// Get Similar Movies
router.get('/similar/:movieId', async (req, res) => {
    try {
        const { movieId } = req.params;

        const movies = await getSimilarMovies(movieId);

        res.status(200).json({
            success: true,
            message: 'Similar movies fetched successfully!',
            totalResults: movies.length,
            results: movies
        });

    } catch (error) {
        console.error('Similar Movies Route Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch similar movies.'
        });
    }
});

// Get Complete Movie Details
router.get('/:movieId', async (req, res) => {
    try {
        const { movieId } = req.params;

        const movie = await getMovieDetails(movieId);

        res.status(200).json({
            success: true,
            message: 'Movie details fetched successfully!',
            movie: movie
        });

    } catch (error) {
        console.error('Movie Details Route Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch movie details.'
        });
    }
});

module.exports = router;