import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

//////////////////////////////////////////////////////
// AXIOS INSTANCE
//////////////////////////////////////////////////////

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

//////////////////////////////////////////////////////
// TOKEN INTERCEPTOR
//////////////////////////////////////////////////////

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

//////////////////////////////////////////////////////
// AUTO LOGOUT ON 401
//////////////////////////////////////////////////////

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

//////////////////////////////////////////////////////
// ✅ AUTH API
//////////////////////////////////////////////////////

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me')
};

//////////////////////////////////////////////////////
// ✅ ASTEROID API
//////////////////////////////////////////////////////

export const asteroidAPI = {
  search: (query, filters = {}) =>
    apiClient.get('/asteroids/search', {
      params: { q: query, ...filters }
    }),

  getById: (id) => apiClient.get(`/asteroids/${id}`),

  getUpcoming: (limit = 20) =>
    apiClient.get('/asteroids/upcoming', {
      params: { limit }
    }),

  getHazardous: (limit = 50) =>
    apiClient.get('/asteroids/hazardous', {
      params: { limit }
    }),

  getStats: () => apiClient.get('/asteroids/stats')
};

//////////////////////////////////////////////////////
// ✅ WATCHLIST API
//////////////////////////////////////////////////////

export const watchlistAPI = {
  getWatchlist: () => apiClient.get('/watchlist'),

  addToWatchlist: (data) =>
    apiClient.post('/watchlist', data),

  removeFromWatchlist: (id) =>
    apiClient.delete(`/watchlist/${id}`)
};

//////////////////////////////////////////////////////
// ✅ ALERT API ⭐ (THIS WAS BREAKING)
//////////////////////////////////////////////////////

export const alertAPI = {
  getAlerts: (limit = 20) =>
    apiClient.get('/alerts', {
      params: { limit }
    }),

  markAsRead: (id) =>
    apiClient.put(`/alerts/${id}/read`)
};

export default apiClient;
