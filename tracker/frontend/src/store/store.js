import { create } from 'zustand';
import { authAPI, asteroidAPI, watchlistAPI, alertAPI } from '../services/api';

/**
 * Auth Store - Manages user authentication state
 */
export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
    set({ token });
  },

  register: async (username, email, password, confirmPassword) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authAPI.register({ username, email, password, confirmPassword });
      set({
        user: response.data.user,
        token: response.data.token,
        isLoading: false
      });
      localStorage.setItem('token', response.data.token);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.error || 'Registration failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authAPI.login({ email, password });
      set({
        user: response.data.user,
        token: response.data.token,
        isLoading: false
      });
      localStorage.setItem('token', response.data.token);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.error || 'Login failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, error: null });
  },

  fetchCurrentUser: async () => {
    set({ isLoading: true });
    try {
      const response = await authAPI.getCurrentUser();
      set({ user: response.data.user, isLoading: false });
      return response.data.user;
    } catch (error) {
      set({ isLoading: false, error: null });
      return null;
    }
  }
}));

/**
 * Asteroid Store - Manages asteroid data and search
 */
export const useAsteroidStore = create((set) => ({
  asteroids: [],
  upcomingApproaches: [],
  hazardousAsteroids: [],
  selectedAsteroid: null,
  isLoading: false,
  error: null,
  stats: null,

  setSelectedAsteroid: (asteroid) => set({ selectedAsteroid: asteroid }),

  fetchUpcomingApproaches: async (limit = 20) => {
    set({ isLoading: true, error: null });
    try {
      const response = await asteroidAPI.getUpcoming(limit);
      set({ upcomingApproaches: response.data.approaches, isLoading: false });
      return response.data.approaches;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchHazardousAsteroids: async (limit = 50) => {
    set({ isLoading: true, error: null });
    try {
      const response = await asteroidAPI.getHazardous(limit);
      set({ hazardousAsteroids: response.data.asteroids, isLoading: false });
      return response.data.asteroids;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  searchAsteroids: async (query, filters = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await asteroidAPI.search(query, filters);
      set({ asteroids: response.data.results, isLoading: false });
      return response.data.results;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchAsteroidStats: async () => {
    try {
      const response = await asteroidAPI.getStats();
      set({ stats: response.data.stats });
      return response.data.stats;
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  }
}));

/**
 * Watchlist Store - Manages user's watched asteroids
 */
export const useWatchlistStore = create((set) => ({
  watchlist: [],
  watchlistStats: null,
  isLoading: false,
  error: null,

  fetchWatchlist: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await watchlistAPI.getWatchlist();
      set({ watchlist: response.data.watchlist, isLoading: false });
      return response.data.watchlist;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  addToWatchlist: async (asteroidData) => {
    try {
      const response = await watchlistAPI.addToWatchlist(asteroidData);
      set((state) => ({
        watchlist: [...state.watchlist, response.data.watchentry]
      }));
      return response.data.watchentry;
    } catch (error) {
      set({ error: error.response?.data?.error || 'Failed to add to watchlist' });
      throw error;
    }
  },

  removeFromWatchlist: async (watchlistId) => {
    try {
      await watchlistAPI.removeFromWatchlist(watchlistId);
      set((state) => ({
        watchlist: state.watchlist.filter((w) => w._id !== watchlistId)
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  fetchWatchlistStats: async () => {
    try {
      const response = await watchlistAPI.getStats();
      set({ watchlistStats: response.data.stats });
      return response.data.stats;
    } catch (error) {
      console.error('Failed to fetch watchlist stats:', error);
    }
  }
}));

/**
 * Alert Store - Manages user alerts
 */
export const useAlertStore = create((set) => ({
  alerts: [],
  alertStats: null,
  unreadCount: 0,
  isLoading: false,
  error: null,

  fetchAlerts: async (limit = 20, offset = 0, filters = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await alertAPI.getAlerts(limit, offset, filters);
      set({
        alerts: response.data.alerts,
        unreadCount: response.data.unreadCount,
        isLoading: false
      });
      return response.data;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  markAsRead: async (alertId) => {
    try {
      await alertAPI.markAsRead(alertId);
      set((state) => ({
        alerts: state.alerts.map((a) =>
          a._id === alertId ? { ...a, isRead: true } : a
        ),
        unreadCount: Math.max(0, state.unreadCount - 1)
      }));
    } catch (error) {
      console.error('Failed to mark alert as read:', error);
    }
  },

  markAllAsRead: async () => {
    try {
      await alertAPI.markAllAsRead();
      set((state) => ({
        alerts: state.alerts.map((a) => ({ ...a, isRead: true })),
        unreadCount: 0
      }));
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  },

  deleteAlert: async (alertId) => {
    try {
      await alertAPI.deleteAlert(alertId);
      set((state) => ({
        alerts: state.alerts.filter((a) => a._id !== alertId)
      }));
    } catch (error) {
      console.error('Failed to delete alert:', error);
    }
  },

  addAlert: (alert) => {
    set((state) => ({
      alerts: [alert, ...state.alerts],
      unreadCount: state.unreadCount + 1
    }));
  },

  fetchAlertStats: async () => {
    try {
      const response = await alertAPI.getStats();
      set({ alertStats: response.data.stats });
      return response.data.stats;
    } catch (error) {
      console.error('Failed to fetch alert stats:', error);
    }
  }
}));

export default {
  useAuthStore,
  useAsteroidStore,
  useWatchlistStore,
  useAlertStore
};
