// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    ME: `${API_BASE_URL}/auth/me`,
    PROFILE: `${API_BASE_URL}/auth/profile`,
    CHANGE_PASSWORD: `${API_BASE_URL}/auth/change-password`,
  },
  
  // Cars
  CARS: {
    LIST: `${API_BASE_URL}/cars`,
    DETAIL: (id) => `${API_BASE_URL}/cars/${id}`,
    CATEGORIES: `${API_BASE_URL}/cars/categories`,
    BRANDS: `${API_BASE_URL}/cars/brands`,
    TOGGLE_AVAILABILITY: (id) => `${API_BASE_URL}/cars/${id}/toggle-availability`,
  },
  
  // Bookings
  BOOKINGS: {
    LIST: `${API_BASE_URL}/bookings`,
    DETAIL: (id) => `${API_BASE_URL}/bookings/${id}`,
    CREATE: `${API_BASE_URL}/bookings`,
    UPDATE_STATUS: (id) => `${API_BASE_URL}/bookings/${id}/status`,
    CANCEL: (id) => `${API_BASE_URL}/bookings/${id}/cancel`,
    STATS: `${API_BASE_URL}/bookings/stats/overview`,
  },
  
  // Users (Admin only)
  USERS: {
    LIST: `${API_BASE_URL}/users`,
    DETAIL: (id) => `${API_BASE_URL}/users/${id}`,
    UPDATE: (id) => `${API_BASE_URL}/users/${id}`,
    DELETE: (id) => `${API_BASE_URL}/users/${id}`,
    TOGGLE_STATUS: (id) => `${API_BASE_URL}/users/${id}/toggle-status`,
    STATS: `${API_BASE_URL}/users/stats/overview`,
    LICENSE: (licenseNumber) => `${API_BASE_URL}/users/license/${licenseNumber}`,
  },
};

export default API_ENDPOINTS; 