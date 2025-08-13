import { API_ENDPOINTS } from '../config/api';

// Helper function for API calls
const apiCall = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      // Handle rate limiting specifically
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API call failed:', error);
    // Handle network errors and other issues
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error. Please check your connection.');
    }
    throw error;
  }
};

// Authentication Service
export const authService = {
  register: async (userData) => {
    return apiCall(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials) => {
    const response = await apiCall(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.token) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }
    
    return response;
  },

  logout: async () => {
    try {
      await apiCall(API_ENDPOINTS.AUTH.LOGOUT, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  getProfile: async () => {
    return apiCall(API_ENDPOINTS.AUTH.ME);
  },

  updateProfile: async (profileData) => {
    return apiCall(API_ENDPOINTS.AUTH.PROFILE, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  changePassword: async (passwordData) => {
    return apiCall(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

// Car Service
export const carService = {
  getAllCars: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    const url = queryParams ? `${API_ENDPOINTS.CARS.LIST}?${queryParams}` : API_ENDPOINTS.CARS.LIST;
    return apiCall(url);
  },

  getCarById: async (id) => {
    return apiCall(API_ENDPOINTS.CARS.DETAIL(id));
  },

  getCategories: async () => {
    return apiCall(API_ENDPOINTS.CARS.CATEGORIES);
  },

  getBrands: async () => {
    return apiCall(API_ENDPOINTS.CARS.BRANDS);
  },

  createCar: async (carData) => {
    return apiCall(API_ENDPOINTS.CARS.LIST, {
      method: 'POST',
      body: JSON.stringify(carData),
    });
  },

  updateCar: async (id, carData) => {
    return apiCall(API_ENDPOINTS.CARS.DETAIL(id), {
      method: 'PUT',
      body: JSON.stringify(carData),
    });
  },

  deleteCar: async (id) => {
    return apiCall(API_ENDPOINTS.CARS.DETAIL(id), {
      method: 'DELETE',
    });
  },

  toggleAvailability: async (id) => {
    return apiCall(API_ENDPOINTS.CARS.TOGGLE_AVAILABILITY(id), {
      method: 'PATCH',
    });
  },
};

// Booking Service
export const bookingService = {
  getAllBookings: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    const url = queryParams ? `${API_ENDPOINTS.BOOKINGS.LIST}?${queryParams}` : API_ENDPOINTS.BOOKINGS.LIST;
    return apiCall(url);
  },

  getBookingById: async (id) => {
    return apiCall(API_ENDPOINTS.BOOKINGS.DETAIL(id));
  },

  createBooking: async (bookingData) => {
    return apiCall(API_ENDPOINTS.BOOKINGS.CREATE, {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  updateBookingStatus: async (id, status) => {
    return apiCall(API_ENDPOINTS.BOOKINGS.UPDATE_STATUS(id), {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  cancelBooking: async (id) => {
    return apiCall(API_ENDPOINTS.BOOKINGS.CANCEL(id), {
      method: 'PATCH',
    });
  },

  getBookingStats: async () => {
    return apiCall(API_ENDPOINTS.BOOKINGS.STATS);
  },
};

const apiServices = {
  authService,
  carService,
  bookingService,
  apiCall,
};

export default apiServices; 