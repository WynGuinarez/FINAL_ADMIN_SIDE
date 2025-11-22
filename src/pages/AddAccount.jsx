import { useState } from 'react'
import { UserPlus, AlertCircle, CheckCircle, MapPin } from 'lucide-react'
import { api } from '../services/api'
import { validateEmail, validatePhoneNumber, validateCoordinates, validatePassword } from '../utils/validation'
import { getErrorMessage } from '../utils/errors'

/**
 * Add Account Page Component
 * 
 * Form for registering new police station accounts with validation:
 * - Email/Username and password for account creation
 * - Police station details (office name, location, head officer)
 * - Contact information and GPS coordinates
 * 
 * Includes client-side validation with helpful info panel.
 * 
 * @returns {JSX.Element} Police account registration form
 */
export default function AddAccount() {
  const [form, setForm] = useState({ email: '', password: '', officeName: '', lat: '', lng: '', contact: '', headName: '' })
  const [msg, setMsg] = useState({ type: '', text: '' })
  const [loading, setLoading] = useState(false)

  function update(k, v) {
    setForm((s) => ({ ...s, [k]: v }))
  }

  async function handleRegister(e) {
    e.preventDefault()
    setMsg({ type: '', text: '' })

    // Validation
    if (!validateEmail(form.email)) {
      setMsg({ type: 'error', text: 'Invalid email format' })
      return
    }
    if (!validatePassword(form.password)) {
      setMsg({ type: 'error', text: 'Password must be at least 6 characters' })
      return
    }
    if (form.lat && form.lng && !validateCoordinates(parseFloat(form.lat), parseFloat(form.lng))) {
      setMsg({ type: 'error', text: 'Invalid coordinates range' })
      return
    }

    setLoading(true)
    try {
      const payload = {
        email: form.email,
        password: form.password,
        officeName: form.officeName,
        location: { lat: parseFloat(form.lat) || 0, lng: parseFloat(form.lng) || 0 },
        contact: form.contact,
        headName: form.headName,
      }
      await api.addPolice(payload)
      setMsg({ type: 'success', text: 'Police account registered successfully!' })
      setForm({ email: '', password: '', officeName: '', lat: '', lng: '', contact: '', headName: '' })
    } catch (err) {
      setMsg({ type: 'error', text: getErrorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Add Police Account</h1>
        <p className="text-slate-400 mt-1">Register a new police station and personnel</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-8">
            <form onSubmit={handleRegister} className="space-y-6">
              {/* Email & Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    required
                    className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                    placeholder="officer@police.gov"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Password</label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => update('password', e.target.value)}
                    className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Office Name */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Police Office Name</label>
                <input
                  type="text"
                  value={form.officeName}
                  onChange={(e) => update('officeName', e.target.value)}
                  className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                  placeholder="Metro Police Station"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-white mb-2 flex items-center gap-2">
                  <MapPin size={16} /> Location Coordinates
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    step="0.0001"
                    value={form.lat}
                    onChange={(e) => update('lat', e.target.value)}
                    className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                    placeholder="Latitude (14.5995)"
                  />
                  <input
                    type="number"
                    step="0.0001"
                    value={form.lng}
                    onChange={(e) => update('lng', e.target.value)}
                    className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                    placeholder="Longitude (120.9842)"
                  />
                </div>
              </div>

              {/* Contact & Head Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Contact Number</label>
                  <input
                    type="tel"
                    value={form.contact}
                    onChange={(e) => update('contact', e.target.value)}
                    className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                    placeholder="+63 2 1234 5678"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Head Officer Name</label>
                  <input
                    type="text"
                    value={form.headName}
                    onChange={(e) => update('headName', e.target.value)}
                    className="w-full px-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/60 focus:bg-white/20 text-white placeholder-slate-400 outline-none transition-all"
                    placeholder="Captain Juan Dela Cruz"
                  />
                </div>
              </div>

              {/* Messages */}
              {msg.text && (
                <div className={`flex items-center gap-3 p-4 rounded-xl backdrop-blur-md border ${msg.type === 'success' ? 'bg-green-600/30 border-green-500/60' : 'bg-red-600/30 border-red-500/60'}`}>
                  {msg.type === 'success' ? (
                    <CheckCircle className="text-green-300" size={20} />
                  ) : (
                    <AlertCircle className="text-red-300" size={20} />
                  )}
                  <p className={`text-sm ${msg.type === 'success' ? 'text-green-200' : 'text-red-200'}`}>{msg.text}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600/60 backdrop-blur-md text-white font-semibold rounded-xl hover:bg-blue-600/80 transition-all border border-blue-500/50 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <UserPlus size={20} />
                {loading ? 'Registering...' : 'Register Police Account'}
              </button>
            </form>
          </div>
        </div>

        {/* Info Panel */}
        <div className="space-y-4">
          <div className="backdrop-blur-xl bg-blue-600/30 border border-blue-500/40 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-3">Required Fields</h3>
            <ul className="text-sm text-slate-300 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span>Email must be unique for each police account</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span>Password will be used for officer login</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span>Location coordinates are used for mapping</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span>Contact number for administrative purposes</span>
              </li>
            </ul>
          </div>

          <div className="backdrop-blur-xl bg-green-600/30 border border-green-500/40 rounded-2xl p-6">
            <h3 className="font-semibold text-white mb-3">Example Coordinates</h3>
            <p className="text-sm text-slate-300 mb-3">City Hall, Manila:</p>
            <div className="text-xs font-mono text-slate-300 space-y-1">
              <div>Lat: 14.5973</div>
              <div>Lng: 120.9782</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
