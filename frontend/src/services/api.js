import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// No token interceptor is needed because the browser sends httpOnly cookies automatically.
api.interceptors.request.use((config) => config);

export default api;
