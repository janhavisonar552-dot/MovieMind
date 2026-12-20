const express = require('express');
const cors = require('cors');
const path = require('path');

// Load Environment Variables
require('dotenv').config({
    path: path.join(__dirname, '.env')
});

// Import Database Connection
const connectDB = require('./config/db');

// Import Routes
const movieRoutes = require('./routes/movieRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const searchHistoryRoutes = require('./routes/searchHistoryRoutes');

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/movies', movieRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/history', searchHistoryRoutes);

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to MovieMind Backend!');
});

// Server Port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB and Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`MovieMind server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();