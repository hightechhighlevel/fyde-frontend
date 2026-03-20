// API Configuration
const isDevelopment = import.meta.env.MODE === 'development';

export const API_BASE_URL = isDevelopment 
  ? 'http://localhost:3001'
  : 'https://bot.fyde.fi';

export const EXTERNAL_API_URL = 'https://api.fyde.fi';

// API endpoints
export const ENDPOINTS = {
  USER: '/api/user',
  TRANSACTION: '/api/tx',
  HEALTH: '/health'
};