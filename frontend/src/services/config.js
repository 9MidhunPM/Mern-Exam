export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5036/api',
  TIMEOUT: 10000,
  ENDPOINTS: {
    BOOKS: '/books',
    HEALTH: '/health',
  },
};

export default API_CONFIG;
