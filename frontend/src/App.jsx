
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';
import SearchHistory from './pages/SearchHistory';

import { searchMovies } from './services/movieService';
import { addToWatchlist } from './services/watchlistService';
import { saveSearchHistory } from './services/searchHistoryService';

import {
    Search,
    Sparkles,
    Film,
    Bookmark,
    Clock,
    ArrowRight,
    LogOut
} from 'lucide-react';

import './App.css';

function Home() {
    const navigate = useNavigate();

    const [memory, setMemory] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [addingMovieId, setAddingMovieId] = useState(null);

    // Get Logged-in User
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('user');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });

    // Logout User
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setUser(null);

        alert('Logged out successfully!');

        navigate('/');
    };

    // Search Movies
    const handleSearch = async (e) => {
        e.preventDefault();

        if (!memory.trim()) {
            alert('Please describe the movie you remember!');
            return;
        }

        try {
            setLoading(true);
            setResult(null);

            const searchMemory = memory.trim();

            const data = await searchMovies(searchMemory);

            setResult(data);

            // Automatically Save Search History
            const token = localStorage.getItem('token');

            if (token) {
                try {
                    await saveSearchHistory(
                        searchMemory,
                        data.results || []
                    );
                } catch (historyError) {
                    console.error(
                        'Search History Error:',
                        historyError
                    );

                    alert(
                        'Movie search completed, but search history could not be saved.'
                    );
                }
            }

        } catch (error) {
            console.error('Search Error:', error);
            alert('Unable to connect to MovieMind backend.');

        } finally {
            setLoading(false);
        }
    };

    // Add Movie to Watchlist
    const handleAddToWatchlist = async (e, movie) => {
        e.stopPropagation();

        const token = localStorage.getItem('token');

        if (!token) {
            alert('Please log in before adding movies to your watchlist.');
            navigate('/login');
            return;
        }

        try {
            setAddingMovieId(movie.id);

            const response = await addToWatchlist(movie);

            alert(response.message);

        } catch (error) {
            console.error('Watchlist Error:', error);

            const message =
                error.response?.data?.message ||
                'Unable to add movie to watchlist.';

            alert(message);

        } finally {
            setAddingMovieId(null);
        }
    };

    return (
        <div className="app">

            {/* Navigation Bar */}
            <nav className="navbar">

                <div
                    className="logo"
                    onClick={() => navigate('/')}
                    style={{ cursor: 'pointer' }}
                >
                    <Film size={28} />

                    <span>
                        Movie<span className="logo-highlight">Mind</span>
                    </span>
                </div>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About</a>
                </div>

                {/* Navigation Actions */}
                <div className="nav-actions">

                    {user && (
                        <span className="user-greeting">
                            Hi, {user.name}
                        </span>
                    )}

                    <button
                        className="nav-btn"
                        onClick={() => navigate('/watchlist')}
                    >
                        <Bookmark size={16} />
                        Watchlist
                    </button>

                    <button
                        className="nav-btn"
                        onClick={() => navigate('/history')}
                    >
                        <Clock size={16} />
                        History
                    </button>

                    {user ? (
                        <button
                            className="login-btn"
                            onClick={handleLogout}
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    ) : (
                        <button
                            className="login-btn"
                            onClick={() => navigate('/login')}
                        >
                            Login
                            <ArrowRight size={16} />
                        </button>
                    )}

                </div>

            </nav>

            {/* Hero Section */}
            <main id="home">

                <section className="hero-section">

                    <div className="badge">
                        <Sparkles size={15} />
                        Your AI-powered movie memory engine
                    </div>

                    <h1>
                        Remember the movie.
                        <br />
                        <span>We'll find it.</span>
                    </h1>

                    <p className="hero-description">
                        Forgotten a movie but remember just one scene?
                        Describe what you remember and let MovieMind
                        help you discover it.
                    </p>

                    {/* Search Box */}
                    <form
                        className="search-box"
                        onSubmit={handleSearch}
                    >

                        <Search size={22} className="search-icon" />

                        <input
                            type="text"
                            placeholder="Describe a scene, character or dialogue..."
                            value={memory}
                            onChange={(e) => setMemory(e.target.value)}
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? 'Searching...' : 'Find Movie'}

                            {!loading && <ArrowRight size={18} />}
                        </button>

                    </form>

                    {/* Search Results */}
                    {result && (
                        <div className="search-result">

                            <h3>{result.message}</h3>

                            <p>Found {result.totalResults} movies</p>

                            <div className="movie-grid">

                                {result.results.map((movie) => (

                                    <div
                                        className="movie-card"
                                        key={movie.id}
                                        onClick={() =>
                                            navigate(`/movie/${movie.id}`)
                                        }
                                        style={{ cursor: 'pointer' }}
                                    >

                                        {movie.poster_path ? (
                                            <img
                                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                                alt={movie.title}
                                            />
                                        ) : (
                                            <div className="no-poster">
                                                No poster available
                                            </div>
                                        )}

                                        <div className="movie-info">

                                            <h4>{movie.title}</h4>

                                            <p className="movie-year">
                                                {movie.release_date?.slice(0, 4) || 'Year unknown'}
                                            </p>

                                            <p className="movie-rating">
                                                ⭐ {movie.vote_average?.toFixed(1) || 'N/A'} / 10
                                            </p>

                                            <p className="movie-overview">
                                                {movie.overview || 'No description available.'}
                                            </p>

                                            {/* Add to Watchlist */}
                                            <button
                                                type="button"
                                                className="watchlist-btn"
                                                disabled={addingMovieId === movie.id}
                                                onClick={(e) =>
                                                    handleAddToWatchlist(e, movie)
                                                }
                                            >
                                                <Bookmark size={16} />

                                                {addingMovieId === movie.id
                                                    ? 'Adding...'
                                                    : 'Add to Watchlist'}
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>
                    )}

                    {/* Example Searches */}
                    <div className="examples">

                        <span>Try something like:</span>

                        <button
                            type="button"
                            onClick={() =>
                                setMemory('A boy discovers he has magical powers')
                            }
                        >
                            A boy discovers magical powers
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setMemory('A movie with a train and a mysterious stranger')
                            }
                        >
                            A mysterious train journey
                        </button>

                    </div>

                </section>

                {/* Features Section */}
                <section className="features-section" id="features">

                    <div className="section-heading">

                        <span>DISCOVER THE MAGIC</span>

                        <h2>Your memories are enough.</h2>

                        <p>
                            Find movies even when you don't remember their names.
                        </p>

                    </div>

                    <div className="feature-cards">

                        <div className="feature-card">
                            <div className="feature-icon">
                                <Search size={25} />
                            </div>

                            <h3>Memory Search</h3>

                            <p>
                                Describe whatever you remember about a movie
                                and discover possible matches.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <Film size={25} />
                            </div>

                            <h3>Scene Discovery</h3>

                            <p>
                                Remember a particular scene or character?
                                Use those details to find your movie.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <Bookmark size={25} />
                            </div>

                            <h3>Personal Watchlist</h3>

                            <p>
                                Keep track of movies you want to watch
                                and save your discoveries.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <Clock size={25} />
                            </div>

                            <h3>Search History</h3>

                            <p>
                                Revisit your previous searches and
                                rediscover movies anytime.
                            </p>
                        </div>

                    </div>

                </section>

            </main>

            {/* Footer */}
            <footer id="about">

                <div className="logo">
                    <Film size={22} />

                    <span>
                        Movie<span className="logo-highlight">Mind</span>
                    </span>
                </div>

                <p>Every forgotten movie has a story.</p>

                <span>© 2026 MovieMind. All rights reserved.</span>

            </footer>

        </div>
    );
}

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/movie/:movieId"
                    element={<MovieDetails />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/watchlist"
                    element={<Watchlist />}
                />

                <Route
                    path="/history"
                    element={<SearchHistory />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;