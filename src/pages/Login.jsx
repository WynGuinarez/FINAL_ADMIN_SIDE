import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LogIn, AlertCircle } from 'lucide-react'
import { api } from '../services/api'
import { ROUTES } from '../constants'
import { storeUser } from '../utils/auth'
import { getErrorMessage } from '../utils/errors'

/**
 * Login Page Component
 * 
 * Handles admin authentication with email/username and password.
 * Upon successful login, stores user session and redirects to dashboard.
 * 
 * @returns {JSX.Element} Login form with authentication UI
 */
export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const admin = await api.loginAdmin({ usernameOrEmail: username, password })
      storeUser(admin)
      const from = (location.state && location.state.from) || { pathname: ROUTES.DASHBOARD }
      navigate(from.pathname || ROUTES.DASHBOARD)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-600/40 backdrop-blur-md rounded-2xl flex items-center justify-center border border-blue-500/60 shadow-lg">
              <span className="text-blue-300 font-bold text-2xl">C</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white">CRASH Admin</h1>
          <p className="mt-2 text-sm text-slate-300">Law Enforcement Management System</p>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-white mb-2">
              Email or Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 transition-all duration-200"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 transition-all duration-200"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-600/30 backdrop-blur-md border border-red-500/60 rounded-xl">
              <AlertCircle className="text-red-300" size={20} />
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600/60 backdrop-blur-md text-white font-semibold rounded-xl hover:bg-blue-600/80 transition-all duration-200 border border-blue-500/50 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogIn size={18} />
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Footer */}
        <div className="border-t border-white/20 pt-6">
          <p className="text-xs text-slate-400 text-center mb-4">
            No signup available. Admin accounts are created via Supabase dashboard.
          </p>
          <div className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl">
            <p className="text-xs font-semibold text-white mb-2">Demo Credentials:</p>
            <p className="text-xs text-slate-300">Email: <code className="font-mono bg-white/5 px-2 py-1 rounded text-blue-300">admin@example.com</code></p>
            <p className="text-xs text-slate-300">Password: <code className="font-mono bg-white/5 px-2 py-1 rounded text-blue-300">password</code></p>
          </div>
        </div>
      </div>
    </div>
  )
}
