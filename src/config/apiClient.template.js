/**
 * API Client Configuration
 * 
 * This file sets up axios with interceptors for:
 * - Authentication (token injection)
 * - Error handling (auto-logout on 401)
 * - CORS support
 * 
 * TODO: Copy this file to src/config/apiClient.js when ready to integrate backend
 */

import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

/**
 * Create axios instance with base configuration
 */
export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // Set to true if using auth cookies
})

/**
 * Request Interceptor
 * Adds auth token to all requests if available
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('crash_admin_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

/**
 * Response Interceptor
 * Handles errors and auto-logout on 401
 */
apiClient.interceptors.response.use(
  (response) => {
    // Successful response
    return response
  },
  (error) => {
    // Handle specific error codes
    if (error.response?.status === 401) {
      // Unauthorized - clear storage and redirect to login
      sessionStorage.removeItem('crash_admin_user')
      sessionStorage.removeItem('crash_admin_token')
      window.location.href = '/login'
    } else if (error.response?.status === 403) {
      // Forbidden - user doesn't have permission
      console.error('Access forbidden')
    } else if (error.response?.status === 404) {
      // Not found
      console.error('Resource not found')
    } else if (error.response?.status === 500) {
      // Server error
      console.error('Server error')
    }
    
    return Promise.reject(error)
  }
)

export default apiClient
