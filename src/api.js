const API_BASE = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

const api = {
  // Auth
  signup: (data) => fetch(`${API_BASE}/auth/signup`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
  login: (data) => fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
  getMe: () => fetch(`${API_BASE}/auth/me`, { headers: getHeaders() }).then(r => r.json()),

  // Products
  getProducts: (params = '') => fetch(`${API_BASE}/products${params ? '?' + params : ''}`, { headers: getHeaders() }).then(r => r.json()),

  // Cart
  getCart: () => fetch(`${API_BASE}/cart`, { headers: getHeaders() }).then(r => r.json()),
  addToCart: (data) => fetch(`${API_BASE}/cart`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
  removeFromCart: (itemId) => fetch(`${API_BASE}/cart/${itemId}`, { method: 'DELETE', headers: getHeaders() }).then(r => r.json()),
  clearCart: () => fetch(`${API_BASE}/cart`, { method: 'DELETE', headers: getHeaders() }).then(r => r.json()),

  // Wishlist
  getWishlist: () => fetch(`${API_BASE}/wishlist`, { headers: getHeaders() }).then(r => r.json()),
  toggleWishlist: (productId) => fetch(`${API_BASE}/wishlist`, { method: 'POST', headers: getHeaders(), body: JSON.stringify({ productId }) }).then(r => r.json()),

  // Newsletter
  subscribe: (email) => fetch(`${API_BASE}/newsletter/subscribe`, { method: 'POST', headers: getHeaders(), body: JSON.stringify({ email }) }).then(r => r.json()),

  // User Profile
  getProfile: () => fetch(`${API_BASE}/users/profile`, { headers: getHeaders() }).then(r => r.json()),
  updateProfile: (data) => fetch(`${API_BASE}/users/profile`, { method: 'PUT', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
  changePassword: (data) => fetch(`${API_BASE}/users/change-password`, { method: 'PUT', headers: getHeaders(), body: JSON.stringify(data) }).then(r => r.json()),
};

export default api;
