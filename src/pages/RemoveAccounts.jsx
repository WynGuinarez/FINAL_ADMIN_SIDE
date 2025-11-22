import { useEffect, useState } from 'react'
import { Trash2, AlertCircle, Phone } from 'lucide-react'
import { api } from '../services/api'
import { getErrorMessage } from '../utils/errors'

/**
 * Remove Accounts Page Component
 * 
 * Manages deletion of police station accounts with confirmation dialog.
 * Displays table of all registered police accounts with delete action.
 * 
 * @returns {JSX.Element} Police accounts management table with remove capability
 */
export default function RemoveAccounts() {
  const [police, setPolice] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    load()
  }, [])

  function load() {
    setLoading(true)
    api.listPolice().then(setPolice).finally(() => setLoading(false))
  }

  async function handleRemove(id) {
    const police_item = police.find((p) => p.id === id)
    const ok = window.confirm(`Are you sure you want to remove "${police_item.officeName}"? This action cannot be undone.`)
    if (!ok) return

    setDeletingId(id)
    try {
      await api.removePolice(id)
      load()
    } catch (err) {
      console.error(getErrorMessage(err))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Remove Police Accounts</h1>
        <p className="text-slate-400 mt-1">Manage and deactivate police accounts</p>
      </div>

      {loading ? (
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-8 text-center">
          <p className="text-slate-300">Loading accounts...</p>
        </div>
      ) : police.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-12 text-center">
          <AlertCircle className="text-slate-500 mx-auto mb-4" size={40} />
          <p className="text-slate-400 text-lg">No police accounts to remove</p>
        </div>
      ) : (
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/10 border-b border-white/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Police Office</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Head Officer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Email</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-white">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {police.map((p) => (
                  <tr key={p.id} className="hover:bg-white/10 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-white">{p.officeName}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Phone size={16} />
                        {p.contact || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{p.headName || 'N/A'}</td>
                    <td className="px-6 py-4 text-slate-300 text-sm">{p.email}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleRemove(p.id)}
                        disabled={deletingId === p.id}
                        className="flex items-center gap-2 px-3 py-2 bg-red-600/40 text-red-200 hover:bg-red-600/60 backdrop-blur-md border border-red-500/60 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm ml-auto"
                      >
                        <Trash2 size={16} />
                        {deletingId === p.id ? 'Removing...' : 'Remove'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-white/10 border-t border-white/20">
            <p className="text-sm text-slate-300">Total accounts: <span className="font-semibold text-white">{police.length}</span></p>
          </div>
        </div>
      )}
    </div>
  )
}
