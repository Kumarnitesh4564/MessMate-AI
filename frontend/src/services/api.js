import axios from 'axios';

// Base Axios instance for all future FastAPI backend requests.
// Uses VITE_API_BASE_URL in production or falls back to local FastAPI dev server.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export default api;
