import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  updatePreferences: (data) => apiClient.put('/auth/preferences', data),
  logout: () => apiClient.post('/auth/logout')
};

// Asteroid API endpoints
export const asteroidAPI = {
  search: (query, filters = {}) => 
    apiClient.get('/asteroids/search', { params: { q: query, ...filters } }),
  getById: (id) => apiClient.get(`/asteroids/${id}`),
  getUpcoming: (limit = 20) => 
    apiClient.get('/asteroids/upcoming', { params: { limit } }),
  getHazardous: (limit = 50) => 
    apiClient.get('/asteroids/hazardous', { params: { limit } }),
  getStats: () => apiClient.get('/asteroids/stats')
};

// Watchlist API endpoints
export const watchlistAPI = {
  getWatchlist: () => apiClient.get('/watchlist'),
  addToWatchlist: (data) => apiClient.post('/watchlist', data),
  removeFromWatchlist: (id) => apiClient.delete(`/watchlist/${id}`),
  updateWatchlistEntry: (id, data) => apiClient.put(`/watchlist/${id}`, data),
  getStats: () => apiClient.get('/watchlist/stats')
};

// Alert API endpoints
export const alertAPI = {
  getAlerts: (limit = 20, offset = 0, filters = {}) => 
    apiClient.get('/alerts', { params: { limit, offset, ...filters } }),
  getAlertById: (id) => apiClient.get(`/alerts/${id}`),
  markAsRead: (id) => apiClient.put(`/alerts/${id}/read`),
  markAllAsRead: () => apiClient.put('/alerts/read-all'),
  deleteAlert: (id) => apiClient.delete(`/alerts/${id}`),
  getStats: () => apiClient.get('/alerts/stats')
};

export default apiClient;
