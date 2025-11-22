/**
 * RequireAuth Component
 * 
 * Protected route wrapper that checks user authentication
 * Redirects unauthenticated users to login page
 */

import { Navigate, useLocation } from 'react-router-dom'

export function RequireAuth({ children }) {
  const location = useLocation()
  const user = sessionStorage.getItem('crash_admin_user')
  
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  
  return children
}

export default RequireAuth
