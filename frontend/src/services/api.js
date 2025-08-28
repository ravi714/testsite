import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// Development fallback - use localhost if production URL is not reachable
const getApiBaseUrl = () => {
  // In development, if we're running on localhost:3000, use localhost:8001 for API
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:8001/api';
  }
  return `${BACKEND_URL}/api`;
};

const API_BASE_URL = getApiBaseUrl();

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      throw new Error(data.detail || `Server error: ${status}`);
    } else if (error.request) {
      // Request made but no response received
      throw new Error('Unable to connect to server. Please check your internet connection.');
    } else {
      // Something else happened
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }
);

// Contact API functions
export const contactApi = {
  // Submit contact form
  submitForm: async (formData) => {
    try {
      const response = await api.post('/contact/submit', formData);
      return response.data;
    } catch (error) {
      console.error('Error submitting contact form:', error);
      throw error;
    }
  },

  // Get all contact submissions (admin)
  getSubmissions: async () => {
    try {
      const response = await api.get('/contact/submissions');
      return response.data;
    } catch (error) {
      console.error('Error fetching contact submissions:', error);
      throw error;
    }
  },

  // Update submission status (admin)
  updateSubmissionStatus: async (submissionId, status) => {
    try {
      const response = await api.patch(`/contact/submissions/${submissionId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating submission status:', error);
      throw error;
    }
  }
};

// Stats API functions
export const statsApi = {
  // Get company statistics
  getStats: async () => {
    try {
      const response = await api.get('/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching company stats:', error);
      // Return fallback stats in case of error
      return {
        success: false,
        data: {
          clients: 150,
          projects: 200,
          success_rate: 98,
          experience: 5
        }
      };
    }
  },

  // Update company statistics (admin)
  updateStats: async (statsData) => {
    try {
      const response = await api.put('/stats', statsData);
      return response.data;
    } catch (error) {
      console.error('Error updating company stats:', error);
      throw error;
    }
  }
};

// General API utility functions
export const apiUtils = {
  // Test API connection
  testConnection: async () => {
    try {
      const response = await api.get('/');
      return response.data;
    } catch (error) {
      console.error('API connection test failed:', error);
      throw error;
    }
  }
};

export default api;