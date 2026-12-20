import axios from 'axios';

const API = axios.create({
    baseURL: 'https://moviemind-c6vm.onrender.com/api'
});

// Get Authentication Headers
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');

    return {
        Authorization: `Bearer ${token}`
    };
};

// Save Search History
export const saveSearchHistory = async (memory, results) => {
    const response = await API.post(
        '/history/save',
        {
            memory,
            results: results.map((movie) => ({
                movieId: movie.id,
                title: movie.title,
                posterPath: movie.poster_path,
                releaseDate: movie.release_date
            }))
        },
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};

// Get Search History
export const getSearchHistory = async () => {
    const response = await API.get(
        '/history',
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};

// Delete Search History
export const deleteSearchHistory = async (historyId) => {
    const response = await API.delete(
        `/history/${historyId}`,
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};