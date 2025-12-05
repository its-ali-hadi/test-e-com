import axios from 'axios';

const api = axios.create({
    baseURL: 'https://api.example.com', // Placeholder
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle global errors (e.g., 401 logout)
        return Promise.reject(error);
    }
);

export default api;
