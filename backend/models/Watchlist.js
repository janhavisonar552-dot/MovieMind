const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        movieId: {
            type: Number,
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        posterPath: {
            type: String,
            default: null
        },

        releaseDate: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate movies in the same user's watchlist
watchlistSchema.index(
    { user: 1, movieId: 1 },
    { unique: true }
);

const Watchlist = mongoose.model('Watchlist', watchlistSchema);

module.exports = Watchlist;