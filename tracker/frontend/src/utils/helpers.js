/**
 * Utility Functions for Frontend
 */

/**
 * Format large numbers with abbreviations
 */
export const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toFixed(0);
};

/**
 * Calculate days until a date
 */
export const daysUntil = (date) => {
  const today = new Date();
  const target = new Date(date);
  const diffTime = target - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Get risk color based on level
 */
export const getRiskColor = (level) => {
  switch (level) {
    case 'low':
      return '#10b981'; // green
    case 'medium':
      return '#f59e0b'; // amber
    case 'high':
      return '#ef5350'; // red-lite
    case 'critical':
      return '#dc2626'; // red
    default:
      return '#6b7280'; // gray
  }
};

/**
 * Get risk color class for Tailwind
 */
export const getRiskColorClass = (level) => {
  switch (level) {
    case 'low':
      return 'text-green-400';
    case 'medium':
      return 'text-yellow-400';
    case 'high':
      return 'text-orange-400';
    case 'critical':
      return 'text-red-400';
    default:
      return 'text-gray-400';
  }
};

/**
 * Format velocity for display
 */
export const formatVelocity = (kmPerSecond) => {
  return `${kmPerSecond.toFixed(2)} km/s`;
};

/**
 * Format distance for display
 */
export const formatDistance = (kilometers) => {
  if (kilometers > 1000000) {
    return `${(kilometers / 1000000).toFixed(2)}M km`;
  }
  return `${(kilometers / 1000).toFixed(0)}K km`;
};

/**
 * Debounce function for search
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle function for scroll events
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Local storage utilities
 */
export const storage = {
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  get: (key) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },
  remove: (key) => localStorage.removeItem(key),
  clear: () => localStorage.clear()
};

export default {
  formatNumber,
  daysUntil,
  getRiskColor,
  getRiskColorClass,
  formatVelocity,
  formatDistance,
  debounce,
  throttle,
  storage
};
