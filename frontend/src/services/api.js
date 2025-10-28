import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5036/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      const errorMessage = error.response.data?.message || error.response.data?.errors || 'An error occurred';
      throw new Error(errorMessage);
    } else if (error.request) {
      throw new Error('No response from server. Please check if the backend is running.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

export const bookAPI = {
  getAllBooks: async () => {
    try {
      return await apiClient.get('/books');
    } catch (error) {
      throw error;
    }
  },

  getBookById: async (id) => {
    try {
      return await apiClient.get(`/books/${id}`);
    } catch (error) {
      throw error;
    }
  },

  createBook: async (bookData) => {
    try {
      return await apiClient.post('/books', bookData);
    } catch (error) {
      throw error;
    }
  },

  updateBook: async (id, bookData) => {
    try {
      return await apiClient.put(`/books/${id}`, bookData);
    } catch (error) {
      throw error;
    }
  },

  deleteBook: async (id) => {
    try {
      return await apiClient.delete(`/books/${id}`);
    } catch (error) {
      throw error;
    }
  },
};

export default apiClient;
