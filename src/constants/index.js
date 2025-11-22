/**
 * Constants for routing configuration
 */

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  ADD_ACCOUNT: '/add-account',
  REMOVE_ACCOUNTS: '/remove-accounts',
  EDIT_ACCOUNTS: '/edit-accounts',
  PROFILE: '/profile',
  ACTIVE_MAP: '/active-map',
  EXPERIMENT_MAP: '/experiment-map',
}

export const STORAGE_KEYS = {
  ADMIN_USER: 'crash_admin_user',
  ADMIN_TOKEN: 'crash_admin_token',
}

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
