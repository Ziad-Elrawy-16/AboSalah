import axios from 'axios';
const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});
// An expired session sends the user to the login page. Login/register errors and the startup /auth/me check handle their own 401.
api.interceptors.response.use((r) => r, (e) => {
  const url = e.config?.url || '', startupCheck = url === '/auth/me' && e.config?.method === 'get';
  if (e.response?.status === 401 && localStorage.getItem('token') && !startupCheck && !['/auth/login', '/auth/register'].includes(url)) {
    localStorage.removeItem('token');
    if (window.location.pathname !== '/login') window.location.href = '/login';
  }
  return Promise.reject(e);
});
export default api;
