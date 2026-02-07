/**
 * Constants used throughout the frontend
 */

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export const RISK_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

export const RISK_THRESHOLDS = {
  LOW: 25,
  MEDIUM: 50,
  HIGH: 75,
  CRITICAL: 100
};

export const ALERT_TYPES = {
  CLOSE_APPROACH: 'close_approach',
  RISK_UPDATE: 'risk_update',
  MILESTONE: 'milestone',
  DISCOVERY: 'discovery',
  CUSTOM: 'custom'
};

export const ALERT_SEVERITIES = {
  INFO: 'info',
  WARNING: 'warning',
  CRITICAL: 'critical'
};

export const NOTIFICATION_FREQUENCIES = {
  INSTANT: 'instant',
  DAILY: 'daily',
  WEEKLY: 'weekly'
};

export const SUBSCRIPTION_TIERS = {
  FREE: 'free',
  PRO: 'pro',
  ENTERPRISE: 'enterprise'
};

export const TIME_FORMATS = {
  DATE_ONLY: 'MMM DD, YYYY',
  FULL: 'MMM DD, YYYY HH:mm',
  TIME_ONLY: 'HH:mm'
};

export default {
  API_BASE_URL,
  SOCKET_URL,
  RISK_LEVELS,
  RISK_THRESHOLDS,
  ALERT_TYPES,
  ALERT_SEVERITIES,
  NOTIFICATION_FREQUENCIES,
  SUBSCRIPTION_TIERS,
  TIME_FORMATS
};
