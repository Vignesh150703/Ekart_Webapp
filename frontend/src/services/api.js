import axios from 'axios';
import config from '../config';

const api = axios.create({
    baseURL: config.API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add a request interceptor to add the auth token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

// Auth services
export const login = async (username, password) => {
    try {
        console.log('Attempting login with:', { username });
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);
        
        console.log('Sending request to:', `${config.API_BASE_URL}/token`);
        const response = await api.post('/token', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        
        console.log('Login response:', response.data);
        if (response.data.access_token) {
            localStorage.setItem('token', response.data.access_token);
            console.log('Token stored in localStorage');
        }
        return response.data;
    } catch (error) {
        console.error('Login error details:', {
            message: error.message,
            response: error.response?.data,
            status: error.response?.status
        });
        throw error;
    }
};

// User services
export const getUsers = async () => {
    const response = await api.get('/users/');
    return response.data;
};

export const getUserById = async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
};

export const createUser = async (userData) => {
    const response = await api.post('/users/', userData);
    return response.data;
};

// Product services
export const getProducts = async () => {
    const response = await api.get('/products/');
    return response.data;
};

export const createProduct = async (productData) => {
    const response = await api.post('/products/', productData);
    return response.data;
};

// Cart services
export const getCart = async () => {
    const response = await api.get('/cart/');
    return response.data;
};

export const addToCart = async (itemData) => {
    const response = await api.post('/cart/items/', itemData);
    return response.data;
};

export const removeFromCart = async (itemId) => {
    const response = await api.delete(`/cart/items/${itemId}`);
    return response.data;
};

// Order services
export const getOrders = async () => {
    const response = await api.get('/orders/');
    return response.data;
};

export const createOrder = async (orderData) => {
    const response = await api.post('/orders/', orderData);
    return response.data;
}; 