import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';


let socket = null;

/**
 * Initialize Socket.io connection
 */
export const initializeSocket = (userId) => {
  if (socket) {
    socket.disconnect();
  }

  socket = io(SOCKET_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5
  });

  socket.on('connect', () => {
    console.log('✓ Connected to server');
    // Join user's personal room
    socket.emit('user-join', userId);
  });

  socket.on('disconnect', () => {
    console.log('✗ Disconnected from server');
  });

  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });

  return socket;
};

/**
 * Get active socket instance
 */
export const getSocket = () => {
  return socket;
};

/**
 * Subscribe to asteroid real-time updates
 */
export const subscribeToAsteroid = (asteroidId) => {
  if (socket) {
    socket.emit('subscribe-asteroid', asteroidId);
  }
};

/**
 * Unsubscribe from asteroid updates
 */
export const unsubscribeFromAsteroid = (asteroidId) => {
  if (socket) {
    socket.emit('unsubscribe-asteroid', asteroidId);
  }
};

/**
 * Request live alerts
 */
export const requestLiveAlerts = (userId) => {
  if (socket) {
    socket.emit('get-live-alerts', userId);
  }
};

/**
 * Mark alert as read via socket
 */
export const markAlertAsReadSocket = (alertId) => {
  if (socket) {
    socket.emit('alert-read', alertId);
  }
};

/**
 * Listen to new alerts
 */
export const onNewAlert = (callback) => {
  if (socket) {
    socket.on('new-alert', callback);
  }
  return () => {
    if (socket) {
      socket.off('new-alert', callback);
    }
  };
};

/**
 * Listen to asteroid updates
 */
export const onAsteroidUpdate = (callback) => {
  if (socket) {
    socket.on('asteroid-update', callback);
  }
  return () => {
    if (socket) {
      socket.off('asteroid-update', callback);
    }
  };
};

/**
 * Listen to global alerts
 */
export const onGlobalAlert = (callback) => {
  if (socket) {
    socket.on('global-alert', callback);
  }
  return () => {
    if (socket) {
      socket.off('global-alert', callback);
    }
  };
};

/**
 * Disconnect socket
 */
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export default {
  initializeSocket,
  getSocket,
  subscribeToAsteroid,
  unsubscribeFromAsteroid,
  requestLiveAlerts,
  markAlertAsReadSocket,
  onNewAlert,
  onAsteroidUpdate,
  onGlobalAlert,
  disconnectSocket
};
