import axios from 'axios';

// ✅ ONLY backend URL from env (NO localhost fallback)
const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error('VITE_API_URL is not defined');
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ✅ Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ================= AUTH API =================
export const authAPI = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (credentials) => api.post('/api/auth/login', credentials),
  getProfile: () => api.get('/api/auth/profile'),
  updateProfile: (userData) => api.put('/api/auth/profile', userData),
};

// ================= PRODUCTS API =================
export const productsAPI = {
  getAll: () => api.get('/api/products'),
  getById: (id) => api.get(`/api/products/${id}`),
  create: (productData) => api.post('/api/products', productData),
  update: (id, productData) => api.put(`/api/products/${id}`, productData),
  delete: (id) => api.delete(`/api/products/${id}`),
};

// ================= CART API =================
export const cartAPI = {
  get: () => api.get('/api/cart'),
  add: (productId, quantity, size) =>
    api.post('/api/cart', { productId, quantity, size }),
  update: (itemId, quantity) =>
    api.put(`/api/cart/${itemId}`, { quantity }),
  remove: (itemId) => api.delete(`/api/cart/${itemId}`),
  clear: () => api.delete('/api/cart'),
};

// ================= ORDERS API =================
export const ordersAPI = {
  create: (orderData) => api.post('/api/orders', orderData),
  getMyOrders: () => api.get('/api/orders/myorders'),
  getById: (id) => api.get(`/api/orders/${id}`),
  getAll: () => api.get('/api/orders'),
  updateStatus: (id, status) =>
    api.put(`/api/orders/${id}/status`, { status }),
};

export default api;
