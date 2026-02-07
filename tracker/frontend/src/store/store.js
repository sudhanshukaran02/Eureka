import { create } from 'zustand';
import { authAPI, asteroidAPI, watchlistAPI, alertAPI } from '../services/api';

//////////////////////////////////////////////////////
// ✅ AUTH STORE
//////////////////////////////////////////////////////

export const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  error: null,

  setToken: (token) => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');

    set({ token });
  },

  //////////////////////////////////////////////////////
  // REGISTER
  //////////////////////////////////////////////////////
  register: async (username, email, password, confirmPassword) => {

    set({ isLoading: true, error: null });

    try {

      const res = await authAPI.register({
        username,
        email,
        password,
        confirmPassword
      });

      const token =
        res.data?.token ||
        res.data?.accessToken ||
        res.data?.data?.token;

      if (!token) throw new Error("Token not found");

      get().setToken(token);

      set({
        user: res.data?.user || res.data?.data?.user || null,
        isLoading: false
      });

      return res.data;

    } catch (err) {

      const msg =
        err.response?.data?.error ||
        err.message ||
        "Registration failed";

      set({ error: msg, isLoading: false });

      throw new Error(msg);
    }
  },

  //////////////////////////////////////////////////////
  // LOGIN
  //////////////////////////////////////////////////////
  login: async (email, password) => {

    set({ isLoading: true, error: null });

    try {

      const res = await authAPI.login({ email, password });

      const token =
        res.data?.token ||
        res.data?.accessToken ||
        res.data?.data?.token;

      if (!token) throw new Error("Token not found");

      get().setToken(token);

      set({
        user: res.data?.user || res.data?.data?.user || null,
        isLoading: false
      });

      return res.data;

    } catch (err) {

      const msg =
        err.response?.data?.error ||
        err.message ||
        "Login failed";

      set({ error: msg, isLoading: false });

      throw new Error(msg);
    }
  },

  //////////////////////////////////////////////////////
  // AUTO LOGIN
  //////////////////////////////////////////////////////
  fetchCurrentUser: async () => {

    const token = localStorage.getItem('token');
    if (!token) return null;

    try {

      const res = await authAPI.getCurrentUser();

      set({
        user: res.data?.user || null,
        isLoading: false
      });

      return res.data?.user;

    } catch {

      localStorage.removeItem('token');

      set({
        user: null,
        token: null,
        isLoading: false
      });

      return null;
    }
  },

  //////////////////////////////////////////////////////
  // LOGOUT
  //////////////////////////////////////////////////////
  logout: () => {

    localStorage.removeItem('token');

    set({
      user: null,
      token: null,
      error: null
    });
  }
}));


//////////////////////////////////////////////////////
// ✅ ASTEROID STORE ⭐ MOST IMPORTANT
//////////////////////////////////////////////////////

export const useAsteroidStore = create((set) => ({
  asteroids: [],
  upcomingApproaches: [],
  hazardousAsteroids: [],
  stats: {
    total: 0,
    hazardous: 0,
    safe: 0,
    averageRiskScore: 0
  },
  isLoading: false,
  error: null,

  //////////////////////////////////////////////////////
  // 🚀 SEARCH (THIS FIXES YOUR BUTTON)
  //////////////////////////////////////////////////////
  searchAsteroids: async (query, filters = {}) => {

    if (!query) return;

    set({ isLoading: true, error: null });

    try {

      const res = await asteroidAPI.search(query, filters);

      console.log("SEARCH RESPONSE:", res.data); // remove later

      set({
        asteroids:
          res.data?.results ||
          res.data?.asteroids ||
          [],
        isLoading: false
      });

    } catch (err) {

      console.error("SEARCH ERROR:", err);

      set({
        asteroids: [],
        isLoading: false,
        error: "Search failed"
      });
    }
  },

  //////////////////////////////////////////////////////
  // UPCOMING
  //////////////////////////////////////////////////////
  fetchUpcomingApproaches: async (limit = 10) => {

    set({ isLoading: true });

    try {

      const res = await asteroidAPI.getUpcoming(limit);

      set({
        upcomingApproaches: res.data?.approaches ?? [],
        isLoading: false
      });

    } catch {

      set({
        upcomingApproaches: [],
        isLoading: false
      });
    }
  },

  //////////////////////////////////////////////////////
  // HAZARDOUS
  //////////////////////////////////////////////////////
  fetchHazardousAsteroids: async (limit = 5) => {

    try {

      const res = await asteroidAPI.getHazardous(limit);

      set({
        hazardousAsteroids: res.data?.asteroids ?? []
      });

    } catch {

      set({ hazardousAsteroids: [] });
    }
  },

  //////////////////////////////////////////////////////
  // STATS
  //////////////////////////////////////////////////////
  fetchAsteroidStats: async () => {

    try {

      const res = await asteroidAPI.getStats();

      set({
        stats: res.data?.stats ?? {
          total: 0,
          hazardous: 0,
          safe: 0,
          averageRiskScore: 0
        }
      });

    } catch {}
  }
}));


//////////////////////////////////////////////////////
// ✅ WATCHLIST STORE
//////////////////////////////////////////////////////

export const useWatchlistStore = create((set) => ({
  watchlist: [],
  isLoading: false,
  error: null,

  fetchWatchlist: async () => {

    set({ isLoading: true });

    try {

      const res = await watchlistAPI.getWatchlist();

      set({
        watchlist: res.data?.watchlist ?? [],
        isLoading: false
      });

    } catch (err) {

      set({
        error: err.message,
        isLoading: false
      });
    }
  },

  addToWatchlist: async (data) => {

    try {

      const res = await watchlistAPI.addToWatchlist(data);

      set((state) => ({
        watchlist: [...state.watchlist, res.data]
      }));

    } catch (err) {
      console.error(err);
    }
  }
}));


//////////////////////////////////////////////////////
// ✅ ALERT STORE
//////////////////////////////////////////////////////

export const useAlertStore = create((set) => ({
  alerts: [],
  unreadCount: 0,
  isLoading: false,
  error: null,

  fetchAlerts: async (limit = 5) => {

    set({ isLoading: true });

    try {

      const res = await alertAPI.getAlerts(limit);

      set({
        alerts: res.data?.alerts ?? [],
        unreadCount: res.data?.unreadCount ?? 0,
        isLoading: false
      });

    } catch (err) {

      set({
        error: err.message,
        isLoading: false
      });
    }
  },

  // ⭐ SOCKET SUPPORT
  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts],
      unreadCount: state.unreadCount + 1
    }))
}));
