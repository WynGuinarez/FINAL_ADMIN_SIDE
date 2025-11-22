import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, Shield, Plus, Trash2, Map, TrendingUp } from 'lucide-react'
import { api } from '../services/api'
import { ROUTES } from '../constants'

/**
 * Dashboard Page Component
 * 
 * Main admin dashboard displaying:
 * - Stats cards (total police accounts, admin accounts, system status)
 * - Quick action shortcuts to other pages
 * - Recently added police accounts table
 * 
 * @returns {JSX.Element} Dashboard with stats, shortcuts, and recent accounts
 */
export default function Dashboard() {
  const [stats, setStats] = useState({ totalPolice: 0, totalAdmins: 0, last5: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getStats().then(setStats).finally(() => setLoading(false))
  }, [])

  const shortcuts = [
    { to: ROUTES.ADD_ACCOUNT, label: 'Add Account', icon: Plus, color: 'bg-blue-500' },
    { to: ROUTES.REMOVE_ACCOUNTS, label: 'Remove Account', icon: Trash2, color: 'bg-red-500' },
    { to: ROUTES.ACTIVE_MAP, label: 'Active Map', icon: Map, color: 'bg-green-500' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">Dashboard</h1>
        <p className="text-white/70 mt-1">Welcome to CRASH Admin Control Panel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Police Accounts</p>
              <p className="text-4xl font-bold text-white mt-2">{stats.totalPolice}</p>
            </div>
            <div className="bg-blue-600/40 backdrop-blur-md p-4 rounded-xl border border-blue-500/60">
              <Users className="text-blue-300" size={28} />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Admin Accounts</p>
              <p className="text-4xl font-bold text-white mt-2">{stats.totalAdmins}</p>
            </div>
            <div className="bg-blue-600/40 backdrop-blur-md p-4 rounded-xl border border-blue-500/60">
              <Shield className="text-blue-300" size={28} />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Active Status</p>
              <p className="text-4xl font-bold text-white mt-2">Operational</p>
            </div>
            <div className="bg-blue-600/40 backdrop-blur-md p-4 rounded-xl border border-blue-500/60">
              <TrendingUp className="text-blue-300" size={28} />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {shortcuts.map(({ to, label, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/20 hover:shadow-xl transition-all duration-200 group"
            >
              <div className={`${color} p-4 rounded-xl mb-4 w-fit group-hover:scale-110 transition-transform bg-opacity-40 backdrop-blur-md`}>
                <Icon className="text-white" size={24} />
              </div>
              <p className="font-semibold text-white">{label}</p>
              <p className="text-sm text-slate-400 mt-1">Quick access →</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Accounts */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Recently Added Accounts</h2>
        {stats.last5.length === 0 ? (
          <div className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-2xl shadow-lg p-8 text-center">
            <p className="text-white/70">No police accounts added yet</p>
          </div>
        ) : (
          <div className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/20 backdrop-blur-md border-b border-white/40">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-white">Office Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-white">Contact</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-white">Head Officer</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-white">Date Added</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/20">
                  {stats.last5.map((p) => (
                    <tr key={p.id} className="hover:bg-white/20 transition-colors">
                      <td className="px-6 py-4 text-sm text-white font-medium">{p.officeName}</td>
                      <td className="px-6 py-4 text-sm text-white/80">{p.contact}</td>
                      <td className="px-6 py-4 text-sm text-white/80">{p.headName}</td>
                      <td className="px-6 py-4 text-sm text-white/70">{new Date(p.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
