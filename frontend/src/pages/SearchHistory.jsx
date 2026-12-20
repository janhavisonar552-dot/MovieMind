import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Trash2, ArrowLeft } from 'lucide-react';

import {
    getSearchHistory,
    deleteSearchHistory
} from '../services/searchHistoryService';

function SearchHistory() {
    const navigate = useNavigate();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    // Fetch Search History
    const fetchHistory = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await getSearchHistory();

            setHistory(response.history || []);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to load search history.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    // Delete Search
    const handleDelete = async (historyId) => {
        try {
            setDeletingId(historyId);

            await deleteSearchHistory(historyId);

            setHistory((previousHistory) =>
                previousHistory.filter(
                    (item) => item._id !== historyId
                )
            );

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to delete search history.'
            );
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return <div>Loading search history...</div>;
    }

    return (
        <div className="history-page">

            <button onClick={() => navigate('/')}>
                <ArrowLeft size={18} />
                Back to Home
            </button>

            <div className="history-heading">
                <History size={30} />
                <h1>Search History</h1>
                <p>Revisit the movies you previously searched for.</p>
                <span>{history.length} Searches</span>
            </div>

            {error && <p>{error}</p>}

            {!error && history.length === 0 && (
                <div className="empty-history">
                    <History size={45} />
                    <h2>No Search History Yet</h2>
                    <p>Your previous searches will appear here.</p>

                    <button onClick={() => navigate('/')}>
                        Discover Movies
                    </button>
                </div>
            )}

            <div className="history-list">

                {history.map((item) => (

                    <div className="history-card" key={item._id}>

                        <div className="history-card-heading">
                            <div>
                                <h2>{item.memory}</h2>

                                <p>
                                    {new Date(item.createdAt).toLocaleString()}
                                </p>

                                <span>
                                    {item.totalResults} Movies Found
                                </span>
                            </div>

                            <button
                                onClick={() => handleDelete(item._id)}
                                disabled={deletingId === item._id}
                            >
                                <Trash2 size={17} />

                                {deletingId === item._id
                                    ? 'Deleting...'
                                    : 'Delete'}
                            </button>
                        </div>

                        <div className="history-movies">

                            {item.results.map((movie) => (

                                <div
                                    className="history-movie"
                                    key={movie._id || movie.movieId}
                                    onClick={() =>
                                        navigate(`/movie/${movie.movieId}`)
                                    }
                                >

                                    {movie.posterPath ? (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w200${movie.posterPath}`}
                                            alt={movie.title}
                                        />
                                    ) : (
                                        <div>No Poster</div>
                                    )}

                                    <h4>{movie.title}</h4>

                                </div>

                            ))}

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default SearchHistory;