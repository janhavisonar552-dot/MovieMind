import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, ArrowLeft } from 'lucide-react';

import {
    getWatchlist,
    removeFromWatchlist
} from '../services/watchlistService';

function Watchlist() {
    const navigate = useNavigate();

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removingId, setRemovingId] = useState(null);
    const [error, setError] = useState('');

    // Fetch Watchlist
    const fetchWatchlist = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await getWatchlist();

            setMovies(response.movies || []);

        } catch (error) {
            console.error('Watchlist Error:', error);

            setError(
                error.response?.data?.message ||
                'Unable to load your watchlist.'
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWatchlist();
    }, []);

    // Remove Movie
    const handleRemove = async (movieId) => {
        try {
            setRemovingId(movieId);

            await removeFromWatchlist(movieId);

            setMovies((previousMovies) =>
                previousMovies.filter(
                    (movie) => movie.movieId !== movieId
                )
            );

        } catch (error) {
            console.error('Remove Error:', error);

            alert(
                error.response?.data?.message ||
                'Unable to remove movie.'
            );

        } finally {
            setRemovingId(null);
        }
    };

    if (loading) {
        return (
            <div className="watchlist-loading">
                Loading your watchlist...
            </div>
        );
    }

    return (
        <div className="watchlist-page">

            <button
                className="back-home-btn"
                onClick={() => navigate('/')}
            >
                <ArrowLeft size={18} />
                Back to Home
            </button>

            <div className="watchlist-heading">
                <Bookmark size={30} />

                <h1>My Watchlist</h1>

                <p>
                    Your saved movies, all in one place.
                </p>

                <span>
                    {movies.length} Movies Saved
                </span>
            </div>

            {error && (
                <p className="watchlist-error">{error}</p>
            )}

            {!error && movies.length === 0 && (
                <div className="empty-watchlist">
                    <Bookmark size={50} />

                    <h2>Your watchlist is empty</h2>

                    <p>
                        Search for movies and add them to your watchlist.
                    </p>

                    <button onClick={() => navigate('/')}>
                        Discover Movies
                    </button>
                </div>
            )}

            <div className="watchlist-grid">

                {movies.map((movie) => (

                    <div
                        className="watchlist-card"
                        key={movie._id}
                    >

                        {movie.posterPath ? (
                            <img
                                src={`https://image.tmdb.org/t/p/w500${movie.posterPath}`}
                                alt={movie.title}
                                onClick={() =>
                                    navigate(`/movie/${movie.movieId}`)
                                }
                            />
                        ) : (
                            <div className="no-poster">
                                No poster available
                            </div>
                        )}

                        <div className="watchlist-card-info">

                            <h3>{movie.title}</h3>

                            <p>
                                {movie.releaseDate?.slice(0, 4) ||
                                    'Year unknown'}
                            </p>

                            <button
                                className="remove-watchlist-btn"
                                onClick={() =>
                                    handleRemove(movie.movieId)
                                }
                                disabled={removingId === movie.movieId}
                            >
                                <Trash2 size={16} />

                                {removingId === movie.movieId
                                    ? 'Removing...'
                                    : 'Remove'}
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Watchlist;