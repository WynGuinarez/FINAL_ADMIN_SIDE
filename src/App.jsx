import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import RequireAuth from './components/RequireAuth'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddAccount from './pages/AddAccount'
import RemoveAccounts from './pages/RemoveAccounts'
import EditAccounts from './pages/EditAccounts'
import Profile from './pages/Profile'
import ActiveMap from './pages/ActiveMap'
import ExperimentMap from './pages/ExperimentMap'
import { ROUTES } from './constants'
import './App.css'

/**
 * Main App Component
 * 
 * Handles:
 * - Main layout structure
 * - Route definitions
 * - Conditional navbar rendering
 * - Authentication guard
 */
export default function App() {
  const location = useLocation()
  const isLoginPage = location.pathname === ROUTES.LOGIN

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {!isLoginPage && <Navbar />}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path={ROUTES.LOGIN} element={<Login />} />
          
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          
          <Route
            path={ROUTES.ADD_ACCOUNT}
            element={
              <RequireAuth>
                <AddAccount />
              </RequireAuth>
            }
          />
          
          <Route
            path={ROUTES.REMOVE_ACCOUNTS}
            element={
              <RequireAuth>
                <RemoveAccounts />
              </RequireAuth>
            }
          />
          
          <Route
            path={ROUTES.EDIT_ACCOUNTS}
            element={
              <RequireAuth>
                <EditAccounts />
              </RequireAuth>
            }
          />
          
          <Route
            path={ROUTES.PROFILE}
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
          
          <Route
            path={ROUTES.ACTIVE_MAP}
            element={
              <RequireAuth>
                <ActiveMap />
              </RequireAuth>
            }
          />
          
          <Route
            path={ROUTES.EXPERIMENT_MAP}
            element={
              <RequireAuth>
                <ExperimentMap />
              </RequireAuth>
            }
          />
          
          {/* Catch-all route */}
          <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        </Routes>
      </main>
    </div>
  )
}
