import { useEffect, useState } from 'react'
import { Edit3, Save, X, MapPin } from 'lucide-react'
import { api } from '../services/api'
import { validateCoordinates } from '../utils/validation'
import { getErrorMessage } from '../utils/errors'

/**
 * Edit Accounts Page Component
 * 
 * Inline editing interface for police station details:
 * - Toggle between view and edit modes per account
 * - Edit office name, location coordinates, contact, and head officer
 * - Validation for GPS coordinates
 * 
 * @returns {JSX.Element} Police accounts list with inline editing capability
 */
export default function EditAccounts() {
  const [police, setPolice] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ officeName: '', lat: '', lng: '', contact: '', headName: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    load()
  }, [])

  function load() {
    setLoading(true)
    api.listPolice().then(setPolice).finally(() => setLoading(false))
  }

  function startEdit(p) {
    setEditingId(p.id)
    setForm({ officeName: p.officeName || '', lat: p.location?.lat || '', lng: p.location?.lng || '', contact: p.contact || '', headName: p.headName || '' })
  }

  function update(k, v) {
    setForm((s) => ({ ...s, [k]: v }))
  }

  async function save() {
    // Validate coordinates if provided
    if (form.lat && form.lng) {
      if (!validateCoordinates(parseFloat(form.lat), parseFloat(form.lng))) {
        console.error('Invalid coordinates')
        return
      }
    }

    setSaving(true)
    try {
      const updates = {
        officeName: form.officeName,
        location: { lat: parseFloat(form.lat) || 0, lng: parseFloat(form.lng) || 0 },
        contact: form.contact,
        headName: form.headName,
      }
      await api.updatePolice(editingId, updates)
      setEditingId(null)
      load()
    } catch (err) {
      console.error(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Edit Police Accounts</h1>
        <p className="text-slate-400 mt-1">Update police station information</p>
      </div>

      {loading ? (
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-8 text-center">
          <p className="text-slate-300">Loading accounts...</p>
        </div>
      ) : police.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-12 text-center">
          <p className="text-slate-400 text-lg">No police accounts to edit</p>
        </div>
      ) : (
        <div className="space-y-4">
          {police.map((p) => (
            <div key={p.id} className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg">
              {editingId === p.id ? (
                // Edit Form
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Office Name</label>
                      <input
                        value={form.officeName}
                        onChange={(e) => update('officeName', e.target.value)}
                        className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 outline-none text-white placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Contact Number</label>
                      <input
                        value={form.contact}
                        onChange={(e) => update('contact', e.target.value)}
                        className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 outline-none text-white placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2 flex items-center gap-2">
                        <MapPin size={14} /> Latitude
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={form.lat}
                        onChange={(e) => update('lat', e.target.value)}
                        className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 outline-none text-white placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2 flex items-center gap-2">
                        <MapPin size={14} /> Longitude
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={form.lng}
                        onChange={(e) => update('lng', e.target.value)}
                        className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 outline-none text-white placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Head Officer Name</label>
                    <input
                      value={form.headName}
                      onChange={(e) => update('headName', e.target.value)}
                      className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 outline-none text-white placeholder-slate-400"
                    />
                  </div>

                  <div className="flex gap-3 justify-end pt-4 border-t border-white/20">
                    <button
                      onClick={() => setEditingId(null)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-lg transition-colors font-medium"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                    <button
                      onClick={save}
                      disabled={saving}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600/60 text-white hover:bg-blue-600/80 backdrop-blur-md border border-blue-500/60 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save size={16} />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              ) : (
                // Display View
                <div className="p-6 flex items-center justify-between hover:bg-white/10 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-lg">{p.officeName}</h3>
                    <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-300">
                      <div>
                        <p className="text-xs text-slate-400">Contact</p>
                        <p className="font-medium text-white">{p.contact || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Head Officer</p>
                        <p className="font-medium text-white">{p.headName || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Latitude</p>
                        <p className="font-mono text-xs text-slate-300">{p.location?.lat?.toFixed(4)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Longitude</p>
                        <p className="font-mono text-xs text-slate-300">{p.location?.lng?.toFixed(4)}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => startEdit(p)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600/40 text-blue-200 hover:bg-blue-600/60 backdrop-blur-md border border-blue-500/60 rounded-lg transition-colors font-medium ml-4"
                  >
                    <Edit3 size={16} />
                    Edit
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
