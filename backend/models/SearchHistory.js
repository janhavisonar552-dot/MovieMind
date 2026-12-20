const mongoose = require('mongoose');

const searchHistorySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        memory: {
            type: String,
            required: true,
            trim: true
        },

        results: [
            {
                movieId: Number,
                title: String,
                posterPath: String,
                releaseDate: String
            }
        ],

        totalResults: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

searchHistorySchema.index({
    user: 1,
    createdAt: -1
});

const SearchHistory = mongoose.model(
    'SearchHistory',
    searchHistorySchema
);

module.exports = SearchHistory;