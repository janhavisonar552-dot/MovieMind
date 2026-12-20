import axios from 'axios';

// Backend API URL
const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// Search Movies
export const searchMovies = async (memory) => {
    try {
        const response = await API.post('/movies/search', {
            memory: memory
        });

        return response.data;

    } catch (error) {
        console.error('Movie Search Error:', error);
        throw error;
    }
};