const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10);

export const config = {
  apiBaseUrl: API_BASE_URL,
  apiTimeout: API_TIMEOUT,
};

export default config;
