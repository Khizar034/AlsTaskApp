import axios from 'axios';
import storageService from './storageUtils';
import { resetToLogin } from './navigationUtils';
import { PROD_AUTH, DEV_AUTH, ENVIRONMENT, DEV_DOMAIN, PROD_DOMAIN } from '@env';

// Create an instance of Axios
const axiosInstance = axios.create({
  baseURL: `${ENVIRONMENT == "PRODUCTION" ? PROD_DOMAIN : DEV_DOMAIN}`,
});

// Flag to prevent multiple 401 redirects
let isRedirectingToLogin = false;

// Request interceptor to add Authorization header
axiosInstance.interceptors.request.use(
  async (config) => {
    // Get the token from AsyncStorage
    const token = await storageService.getItem('userToken');
    
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }    
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 Unauthorized
axiosInstance.interceptors.response.use(
  (response) => {
    // Return successful responses as-is
    return response;
  },
  async (error) => {
    const status = error?.response?.status;

    if (status === 401 && !isRedirectingToLogin) {
      isRedirectingToLogin = true;
      console.log('Unauthorized (401) - Clearing session and redirecting to login');

      try {
        // Clear stored token and auth data
        await storageService.removeItem('userToken');
        await storageService.removeItem('auth-storage');

        // Reset auth store state (import dynamically to avoid circular dependency)
        const { default: useAuthStore } = await import('../zustand/stores/authStore');
        useAuthStore.setState({ user: null, isLoggedIn: false, isLoading: false, error: null });

        // Navigate to login screen
        resetToLogin();
      } catch (clearError) {
        console.error('Error during 401 cleanup:', clearError);
      } finally {
        // Reset flag after a delay to allow navigation to complete
        setTimeout(() => {
          isRedirectingToLogin = false;
        }, 1000);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;