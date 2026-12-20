import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
    ArrowLeft,
    Star,
    Calendar,
    Clock
} from 'lucide-react';

import {
    getMovieDetails,
    getSimilarMovies
} from '../services/movieDetailsService';


function MovieDetails() {

    const { movieId } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [similarMovies, setSimilarMovies] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');


    // Fetch movie details and similar movies
    useEffect(() => {

        const fetchMovie = async () => {

            try {

                setLoading(true);
                setError('');
                setMovie(null);
                setSimilarMovies([]);

                // Fetch complete movie details
                const data = await getMovieDetails(movieId);

                setMovie(data.movie);

                // Fetch similar movies separately
                try {

                    const similarData = await getSimilarMovies(movieId);

                    setSimilarMovies(
                        similarData.results || []
                    );

                } catch (similarError) {

                    console.error(
                        'Similar Movies Error:',
                        similarError
                    );

                }

            } catch (err) {

                console.error('Movie Details Error:', err);

                setError('Unable to load movie details.');

            } finally {

                setLoading(false);

            }

        };

        fetchMovie();

    }, [movieId]);


    // Loading Screen
    if (loading) {

        return (
            <div className="movie-details-page loading-screen">

                <div className="loader"></div>

                <h2>Finding Your Movie...</h2>

                <p>
                    Please wait while MovieMind collects movie information.
                </p>

            </div>
        );

    }


    // Error Screen
    if (error || !movie) {

        return (
            <div className="movie-details-page error-screen">

                <div className="error-container">

                    <h1>Oops! Something went wrong.</h1>

                    <p>
                        {error || 'We could not find this movie.'}
                    </p>

                    <div className="error-buttons">

                        <button onClick={() => window.location.reload()}>
                            Try Again
                        </button>

                        <button onClick={() => navigate('/')}>
                            Back to Home
                        </button>

                    </div>

                </div>

            </div>
        );

    }


    // Main Movie Details Page
    return (

        <div className="movie-details-page">

            {/* Back Button */}

            <button onClick={() => navigate(-1)}>
                <ArrowLeft size={18} />
                Back
            </button>


            {/* Movie Backdrop */}

            {movie.backdrop_path && (

                <div
                    className="movie-backdrop"
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
                    }}
                />

            )}


            {/* Main Movie Details */}

            <div className="movie-details-container">

                {/* Movie Poster */}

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


                <div className="movie-details-info">

                    <h1>{movie.title}</h1>


                    {/* Overview */}

                    <p>
                        {movie.overview || 'No description available.'}
                    </p>


                    {/* Release Date */}

                    <p>
                        <Calendar size={16} />

                        {' '}Release Date: {movie.release_date || 'Unknown'}
                    </p>


                    {/* Rating */}

                    <p>
                        <Star size={16} />

                        {' '}Rating: {
                            movie.vote_average != null
                                ? movie.vote_average.toFixed(1)
                                : 'N/A'
                        }/10
                    </p>


                    {/* Runtime */}

                    <p>
                        <Clock size={16} />

                        {' '}Runtime: {movie.runtime || 'Unknown'} minutes
                    </p>


                    {/* Genres */}

                    <h3>Genres</h3>

                    <div className="genre-list">

                        {movie.genres?.map((genre) => (

                            <span key={genre.id}>
                                {genre.name}
                            </span>

                        ))}

                    </div>


                    {/* Cast & Crew */}

                    <h3>Cast & Crew</h3>

                    <div className="cast-list">

                        {movie.credits?.cast?.length > 0 ? (

                            movie.credits.cast.slice(0, 8).map((actor) => (

                                <div
                                    className="cast-card"
                                    key={actor.id}
                                >

                                    <h4>{actor.name}</h4>

                                    <p>
                                        {actor.character || 'Unknown role'}
                                    </p>

                                </div>

                            ))

                        ) : (

                            <p>Cast information unavailable.</p>

                        )}

                    </div>


                    {/* Director & Writers */}

                    <h3>Director & Writers</h3>

                    <div className="crew-list">

                        <div className="crew-card">

                            <span>Director</span>

                            <strong>
                                {movie.credits?.crew?.find(
                                    person => person.job === 'Director'
                                )?.name || 'Not available'}
                            </strong>

                        </div>


                        <div className="crew-card">

                            <span>Writer</span>

                            <strong>
                                {movie.credits?.crew?.filter(
                                    person =>
                                        person.job === 'Writer' ||
                                        person.job === 'Screenplay' ||
                                        person.job === 'Story'
                                ).map(
                                    person => person.name
                                ).filter(
                                    (name, index, array) =>
                                        array.indexOf(name) === index
                                ).join(', ') || 'Not available'}
                            </strong>

                        </div>

                    </div>


                    {/* Production Information */}

                    <h3>Production Information</h3>

                    <div className="production-info">

                        <div>

                            <span>Original Language</span>

                            <strong>
                                {movie.original_language?.toUpperCase() || 'N/A'}
                            </strong>

                        </div>


                        <div>

                            <span>Budget</span>

                            <strong>
                                {movie.budget
                                    ? '$' + movie.budget.toLocaleString()
                                    : 'Not available'}
                            </strong>

                        </div>


                        <div>

                            <span>Revenue</span>

                            <strong>
                                {movie.revenue
                                    ? '$' + movie.revenue.toLocaleString()
                                    : 'Not available'}
                            </strong>

                        </div>


                        <div>

                            <span>Status</span>

                            <strong>
                                {movie.status || 'N/A'}
                            </strong>

                        </div>

                    </div>


                    {/* Production Companies */}

                    <h3>Production Companies</h3>

                    <div className="production-companies">

                        {movie.production_companies?.length > 0 ? (

                            movie.production_companies.map((company) => (

                                <div
                                    className="company-card"
                                    key={company.id}
                                >

                                    {company.logo_path && (

                                        <img
                                            src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                                            alt={company.name}
                                        />

                                    )}

                                    <p>{company.name}</p>

                                </div>

                            ))

                        ) : (

                            <p>
                                Production company information unavailable.
                            </p>

                        )}

                    </div>

                </div>

            </div>


            {/* Similar Movies Section */}

            <section className="similar-movies-section">

                <h2>Similar Movies</h2>

                <p>
                    Discover more movies you might enjoy.
                </p>


                {similarMovies.filter(
                    similarMovie => similarMovie.id !== movie.id
                ).length > 0 ? (

                    <div className="similar-movies-grid">

                        {similarMovies
                            .filter(similarMovie => similarMovie.id !== movie.id)
                            .slice(0, 12)
                            .map((similarMovie) => (

                                <div
                                    className="similar-movie-card"
                                    key={similarMovie.id}
                                    onClick={() => navigate(`/movie/${similarMovie.id}`)}
                                >

                                    {similarMovie.poster_path ? (

                                        <img
                                            src={`https://image.tmdb.org/t/p/w500${similarMovie.poster_path}`}
                                            alt={similarMovie.title}
                                        />

                                    ) : (

                                        <div className="similar-no-poster">
                                            No Poster
                                        </div>

                                    )}


                                    <div className="similar-movie-info">

                                        <h3>
                                            {similarMovie.title}
                                        </h3>

                                        <p>
                                            {similarMovie.release_date
                                                ? similarMovie.release_date.substring(0, 4)
                                                : 'Year unknown'}
                                        </p>

                                        <span>
                                            <Star size={14} />

                                            {' '}

                                            {similarMovie.vote_average != null
                                                ? similarMovie.vote_average.toFixed(1)
                                                : 'N/A'}
                                        </span>

                                    </div>

                                </div>

                            ))}

                    </div>

                ) : (

                    <p className="no-similar-movies">
                        No similar movies available.
                    </p>

                )}

            </section>

        </div>

    );

}


export default MovieDetails;