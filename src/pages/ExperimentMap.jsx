import { useState } from 'react'
import { MapPin, Send, MessageSquare, Code } from 'lucide-react'

/**
 * Experiment Map Page Component
 * 
 * Backend testing and route simulation sandbox:
 * - Set start and destination coordinates via modal prompts
 * - Simulate backend route calculation requests
 * - Display mock backend response in JSON format
 * - Preview of mobile notification messages
 * 
 * Ready for integration with real routing backend API.
 * 
 * @returns {JSX.Element} Experimental map with backend testing UI
 */
export default function ExperimentMap() {
  const [start, setStart] = useState(null)
  const [dest, setDest] = useState(null)
  const [response, setResponse] = useState(null)
  const [message, setMessage] = useState('')

  function clickMapSet(type) {
    const lat = window.prompt('Enter latitude (e.g. 14.5995)')
    const lng = window.prompt('Enter longitude (e.g. 120.9842)')
    if (!lat || !lng) return
    const p = { lat: parseFloat(lat), lng: parseFloat(lng) }
    if (type === 'start') {
      setStart(p)
      setMessage('')
      setResponse(null)
    } else {
      setDest(p)
      setMessage('')
      setResponse(null)
    }
  }

  function showRoute() {
    if (!start || !dest) {
      alert('Please set both start and destination pins')
      return
    }
    setResponse(null)
    // Simulate backend call
    setTimeout(() => {
      const mock = {
        success: true,
        data: {
          start,
          destination: dest,
          route: [start, { lat: (start.lat + dest.lat) / 2, lng: (start.lng + dest.lng) / 2 }, dest],
          eta: '5 minutes',
          distance: '2.3 km',
          trafficLevel: 'moderate',
          timestamp: new Date().toISOString(),
        },
      }
      setResponse(mock)
      // Generate sample message
      setMessage(`Route request from (${start.lat.toFixed(4)}, ${start.lng.toFixed(4)}) to (${dest.lat.toFixed(4)}, ${dest.lng.toFixed(4)}) processed. ETA: 5 minutes`)
    }, 500)
  }

  function clearAll() {
    setStart(null)
    setDest(null)
    setResponse(null)
    setMessage('')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-white">Experiment Map</h1>
        <p className="text-slate-400 mt-1">Backend testing and route simulation sandbox</p>
      </div>

      {/* Controls */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg p-6">
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            Use the buttons below to set start and destination pins, then request a route calculation from the backend.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => clickMapSet('start')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600/40 text-blue-200 hover:bg-blue-600/60 backdrop-blur-md border border-blue-500/60 rounded-lg transition-colors font-medium"
            >
              <MapPin size={18} />
              Add Start Pin
            </button>
            <button
              onClick={() => clickMapSet('dest')}
              className="flex items-center gap-2 px-4 py-2 bg-orange-600/40 text-orange-200 hover:bg-orange-600/60 backdrop-blur-md border border-orange-500/60 rounded-lg transition-colors font-medium"
            >
              <MapPin size={18} />
              Add Destination Pin
            </button>
            <button
              onClick={showRoute}
              disabled={!start || !dest}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600/60 text-white hover:bg-blue-600/80 backdrop-blur-md border border-blue-500/60 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
              Show Route
            </button>
            <button
              onClick={clearAll}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-lg transition-colors font-medium"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Coordinates Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`rounded-2xl p-6 backdrop-blur-xl border ${start ? 'bg-blue-600/30 border-blue-500/40' : 'bg-white/10 border-white/20'}`}>
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <MapPin className={start ? 'text-blue-300' : 'text-slate-500'} size={18} />
            Start Location
          </h3>
          {start ? (
            <div className="font-mono text-sm space-y-1">
              <div className="text-slate-300">
                <span className="text-slate-400">Latitude:</span> {start.lat.toFixed(6)}
              </div>
              <div className="text-slate-300">
                <span className="text-slate-400">Longitude:</span> {start.lng.toFixed(6)}
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">Not set</p>
          )}
        </div>

        <div className={`rounded-2xl p-6 backdrop-blur-xl border ${dest ? 'bg-orange-600/30 border-orange-500/40' : 'bg-white/10 border-white/20'}`}>
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
            <MapPin className={dest ? 'text-orange-300' : 'text-slate-500'} size={18} />
            Destination
          </h3>
          {dest ? (
            <div className="font-mono text-sm space-y-1">
              <div className="text-slate-300">
                <span className="text-slate-400">Latitude:</span> {dest.lat.toFixed(6)}
              </div>
              <div className="text-slate-300">
                <span className="text-slate-400">Longitude:</span> {dest.lng.toFixed(6)}
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">Not set</p>
          )}
        </div>
      </div>

      {/* Backend Response */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <Code size={20} /> Backend Response
          </h3>
        </div>
        <div className="p-6">
          <pre className="bg-slate-950/60 text-slate-100 p-6 rounded-lg font-mono text-sm overflow-x-auto max-h-80 backdrop-blur-md border border-slate-700/50">
            {response ? JSON.stringify(response, null, 2) : '// No response yet\n// Set both pins and click "Show Route" to test'}
          </pre>
        </div>
      </div>

      {/* Message Simulation */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-green-600/30 backdrop-blur-md border-b border-white/20 px-6 py-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <MessageSquare size={20} /> Message Simulation
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-300 mb-4">
            If this were sent to a mobile device (display preview only):
          </p>
          {message ? (
            <div className="bg-blue-600/40 backdrop-blur-md border border-blue-500/60 rounded-lg p-4">
              <div className="text-sm">
                <p className="text-white font-medium">Notification:</p>
                <p className="text-slate-300 mt-2">{message}</p>
                <p className="text-xs text-slate-400 mt-2">{new Date().toLocaleTimeString()}</p>
              </div>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4 text-center text-slate-500">
              <p>No message generated</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
