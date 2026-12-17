import axios from 'axios';
import { isDemoMode } from '../demo/config';
import { createDemoAdapter } from '../demo/demoAdapter';
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const isLocalHost = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname);
const baseURL = isLocalHost ? 'http://localhost:5000/api' : (configuredApiUrl || 'https://autisconnect.onrender.com/api');
const api = axios.create({
  baseURL,
  adapter: isDemoMode ? createDemoAdapter() : undefined,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: false,
});
api.interceptors.request.use((config) => {
  const token = isDemoMode ? sessionStorage.getItem('ac_demo_auth_v1') : localStorage.getItem('token');
  if (token && !isDemoMode) config.headers.Authorization = 'Bearer ' + token;
  else if (isDemoMode) delete config.headers.Authorization;
  const contextKey = sessionStorage.getItem('ac_current_context');
  if (/^(hospital|clinic|school):[1-9]\d*$/.test(contextKey || '')) config.headers['X-AutisConnect-Context'] = contextKey;
  else delete config.headers['X-AutisConnect-Context'];
  return config;
}, (error) => Promise.reject(error));
api.interceptors.response.use((response) => response, (error) => {
  if (!error.response) console.error(isDemoMode ? 'Erro no adaptador local da demonstração:' : 'Erro de conexão com a API:', error.message);
  else {
    const status = error.response.status, url = error.response.config?.url || '';
    const silent404 = status === 404 && (url.includes('/patient-progress') || url.includes('/appointment-types'));
    if (!silent404) console.error('Erro na requisição:', status, error.response.data);
    if (status === 401 && !isDemoMode) {
      localStorage.removeItem('token'); sessionStorage.removeItem('ac_current_context');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    } else if (status === 404 && !silent404) console.log('Erro 404 detectado:', url);
  }
  return Promise.reject(error);
});
export default api;
