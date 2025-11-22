import { useEffect, useState } from 'react'
import { Map, Users, AlertCircle } from 'lucide-react'
import { api } from '../services/api'

/**
 * Active Map Visualization Page Component
 * 
 * Real-time map visualization dashboard featuring:
 * - Toggle display of police stations and active cases
 * - Interactive map placeholder (ready for Leaflet/Mapbox integration)
 * - Police stations list panel with click-to-view details
 * - Station details panel showing selected location information
 * 
 * @returns {JSX.Element} Map visualization interface with station data
 */
export default function ActiveMap() {
  const [showPolice, setShowPolice] = useState(true)
  const [showCases, setShowCases] = useState(false)
  const [police, setPolice] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPin, setSelectedPin] = useState(null)

  useEffect(() => {
    setLoading(true)
    api.listPolice().then(setPolice).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Active Map Visualization</h1>
        <p className="text-slate-400 mt-1">Real-time monitoring of police stations and active cases</p>
      </div>

      {/* Controls */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-6">
        <h3 className="font-semibold text-white mb-4">Display Options</h3>
        <div className="flex flex-col sm:flex-row gap-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showPolice}
              onChange={(e) => setShowPolice(e.target.checked)}
              className="w-4 h-4 text-blue-400 rounded"
            />
            <span className="text-white font-medium">
              <Users size={16} className="inline mr-2" />
              Show Police Stations ({police.length})
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showCases}
              onChange={(e) => setShowCases(e.target.checked)}
              className="w-4 h-4 text-blue-400 rounded"
            />
            <span className="text-white font-medium">
              <AlertCircle size={16} className="inline mr-2" />
              Show Active Cases (0)
            </span>
          </label>
        </div>
      </div>

      {/* Map Container */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
        <div className="h-96 bg-gradient-to-br from-slate-800/50 to-slate-900/50 flex items-center justify-center relative backdrop-blur-sm">
          <div className="text-center">
            <Map className="text-slate-500 mx-auto mb-4" size={48} />
            <p className="text-white text-lg mb-2">Map Placeholder</p>
            <p className="text-slate-400 text-sm">Integrate Leaflet, Mapbox, or Google Maps here for interactive mapping</p>
          </div>
        </div>

        {/* Legend */}
        <div className="border-t border-white/20 p-6">
          <p className="text-sm text-slate-300 mb-4">Legend:</p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-slate-300">Police Station</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <span className="text-sm text-slate-300">Active Case</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="text-sm text-slate-300">Resolved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Data Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Police Stations */}
        {showPolice && (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-blue-600/30 backdrop-blur-md border-b border-white/20 px-6 py-4">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Users size={20} /> Active Police Stations
              </h3>
            </div>
            <div className="divide-y divide-white/10 max-h-96 overflow-y-auto">
              {loading ? (
                <div className="p-6 text-center text-slate-400">Loading...</div>
              ) : police.length === 0 ? (
                <div className="p-6 text-center text-slate-400">No police stations registered</div>
              ) : (
                police.map((p) => (
                  <div
                    key={p.id}
                    className={`p-4 cursor-pointer hover:bg-white/10 transition-colors ${selectedPin?.id === p.id ? 'bg-white/10' : ''}`}
                    onClick={() => setSelectedPin(p)}
                  >
                    <h4 className="font-semibold text-white">{p.officeName}</h4>
                    <div className="text-sm text-slate-300 mt-2 space-y-1">
                      <div>📍 {p.location?.lat?.toFixed(4)}, {p.location?.lng?.toFixed(4)}</div>
                      <div>👤 {p.headName || 'N/A'}</div>
                      <div>📞 {p.contact || 'N/A'}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Active Cases (Mock) */}
        {showCases && (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-red-600/30 backdrop-blur-md border-b border-white/20 px-6 py-4">
              <h3 className="font-bold text-white flex items-center gap-2">
                <AlertCircle size={20} /> Active Cases
              </h3>
            </div>
            <div className="p-6 text-center text-slate-400">
              <AlertCircle className="mx-auto mb-2 text-slate-500" size={32} />
              <p>No active cases in this view</p>
            </div>
          </div>
        )}

        {/* Selected Pin Details */}
        {selectedPin && (
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-green-600/30 backdrop-blur-md border-b border-white/20 px-6 py-4">
              <h3 className="font-bold text-white">Station Details</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-slate-400">Office Name</p>
                <p className="font-semibold text-white">{selectedPin.officeName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Head Officer</p>
                <p className="font-semibold text-white">{selectedPin.headName || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Contact</p>
                <p className="font-semibold text-white">{selectedPin.contact || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="font-semibold text-white break-all">{selectedPin.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className="font-mono text-sm text-slate-300">
                  {selectedPin.location?.lat?.toFixed(4)}, {selectedPin.location?.lng?.toFixed(4)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
