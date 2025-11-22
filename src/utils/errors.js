/**
 * Error Handling Utilities
 * 
 * Standard error handling and user feedback
 */

export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
    this.name = 'AppError'
  }
}

export function getErrorMessage(error) {
  if (error.message) {
    return error.message
  }
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  if (error.response?.statusText) {
    return error.response.statusText
  }
  return 'An unexpected error occurred. Please try again.'
}

export function isNetworkError(error) {
  return !error.response && error.message === 'Network Error'
}

export function isTimeoutError(error) {
  return error.code === 'ECONNABORTED'
}

export function isAuthError(error) {
  return error.response?.status === 401 || error.response?.status === 403
}

export function isNotFoundError(error) {
  return error.response?.status === 404
}

export function isValidationError(error) {
  return error.response?.status === 400
}
