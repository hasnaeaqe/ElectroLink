import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090';

const axiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
});

// Avant chaque requête : ajouter le token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Après chaque réponse : si le token est invalide ou expiré, déconnecter proprement (BUG-003)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const surPageLogin = window.location.pathname.startsWith('/admin/login');

    if ((status === 401 || status === 403) && localStorage.getItem('adminToken') && !surPageLogin) {
      localStorage.removeItem('adminToken');
      sessionStorage.setItem('sessionExpired', 'true');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;