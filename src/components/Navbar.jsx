import { Link, useNavigate } from 'react-router-dom'
import { Menu, LogOut, Settings, LayoutDashboard, UserPlus, Trash2, Edit, Map, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { ROUTES } from '../constants'
import { getStoredUser, clearAuth } from '../utils/auth'

/**
 * Navbar Component
 * 
 * Main navigation bar with:
 * - Logo
 * - Navigation links
 * - User profile dropdown
 * - Mobile menu toggle
 * - Logout functionality
 */
export default function Navbar() {
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const user = getStoredUser()

  function handleLogout() {
    clearAuth()
    navigate(ROUTES.LOGIN)
  }

  const navLinks = [
    { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { to: ROUTES.ADD_ACCOUNT, label: 'Add Account', icon: UserPlus },
    { to: ROUTES.REMOVE_ACCOUNTS, label: 'Remove', icon: Trash2 },
    { to: ROUTES.EDIT_ACCOUNTS, label: 'Edit', icon: Edit },
    { to: ROUTES.ACTIVE_MAP, label: 'Active Map', icon: Map },
    { to: ROUTES.EXPERIMENT_MAP, label: 'Experiment', icon: AlertCircle },
  ]

  return (
    <nav className="backdrop-blur-lg bg-white/10 border-b border-white/20 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600/40 backdrop-blur-md rounded-lg flex items-center justify-center border border-blue-500/60">
              <span className="font-bold text-blue-300 text-lg">C</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline">CRASH Admin</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <Icon size={16} />
                <span className="hidden lg:inline">{label}</span>
              </Link>
            ))}
          </div>

          {/* Right side - Profile and Logout */}
          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              <Settings size={16} />
              <span className="hidden lg:inline">Profile</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-blue-600/40 text-blue-200 hover:bg-blue-600/60 transition-all duration-200 border border-blue-500/60"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 transition-all"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 block w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
            <Link
              to="/profile"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 block w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Settings size={16} />
              Profile
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
