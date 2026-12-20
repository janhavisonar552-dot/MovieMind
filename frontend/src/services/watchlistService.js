import axios from 'axios';

const API = axios.create({
    baseURL: 'https://moviemind-c6vm.onrender.com/api'
});

// Get authentication token
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');

    return {
        Authorization: `Bearer ${token}`
    };
};

// Add movie to Watchlist
export const addToWatchlist = async (movie) => {
    try {
        const response = await API.post(
            '/watchlist/add',
            {
                movieId: movie.id,
                title: movie.title,
                posterPath: movie.poster_path,
                releaseDate: movie.release_date
            },
            {
                headers: getAuthHeaders()
            }
        );

        return response.data;

    } catch (error) {
        console.error('Add Watchlist Error:', error);
        throw error;
    }
};

// Get Watchlist
export const getWatchlist = async () => {
    try {
        const response = await API.get(
            '/watchlist',
            {
                headers: getAuthHeaders()
            }
        );

        return response.data;

    } catch (error) {
        console.error('Get Watchlist Error:', error);
        throw error;
    }
};

// Remove movie from Watchlist
export const removeFromWatchlist = async (movieId) => {
    try {
        const response = await API.delete(
            `/watchlist/${movieId}`,
            {
                headers: getAuthHeaders()
            }
        );

        return response.data;

    } catch (error) {
        console.error('Remove Watchlist Error:', error);
        throw error;
    }
};