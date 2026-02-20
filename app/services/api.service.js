import axios from 'axios';
import Config from 'react-native-config';
import { store } from '../redux/store';
import { autoLogout } from '../utils/logout.util';

/**
 * Axios Instance Configuration
 * 
 * Note: Implementation details removed for demo version
 * This file demonstrates the API service structure
 */

const axiosInstance = axios.create({
  baseURL: Config.BASE_URL + "api/",
  timeout: 100000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - adds authentication token to headers
axiosInstance.interceptors.request.use(
  function (config) {
    // Implementation removed for demo version
    // Gets token from Redux store and adds to Authorization header
    // Format: Authorization: Bearer {token}
    const authToken = store.getState().userReducer.token;
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

// Response interceptor - handles errors and auto-logout
axiosInstance.interceptors.response.use(
  function (response) {
    // Implementation removed for demo version
    // Checks for 401, 403, 410 status codes and triggers auto-logout
    if (
      response.data?.status === 410 ||
      response.data?.status === 401 ||
      response.data?.status === 403
    ) {
      autoLogout();
    }
    return response;
  },
  function (error) {
    return Promise.reject(error);
  },
);

export default axiosInstance;
