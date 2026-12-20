import axios from 'axios';

const API = axios.create({
    baseURL: 'https://moviemind-c6vm.onrender.com/api'
});

// Fetch complete movie details
export const getMovieDetails = async (movieId) => {
    try {
        const response = await API.get(`/movies/${movieId}`);

        return response.data;

    } catch (error) {
        console.error('Movie Details Error:', error);
        throw error;
    }
};

// Fetch similar movies
export const getSimilarMovies = async (movieId) => {
    try {
        const response = await API.get(`/movies/similar/${movieId}`);

        return response.data;

    } catch (error) {
        console.error('Similar Movies Error:', error);
        throw error;
    }
};