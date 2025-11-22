// Mock API service using localStorage for demo and dev
// TODO: Replace all functions with real API calls to your backend

const STORAGE_KEY = 'crash_admin_data_v1'

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function initData() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) return JSON.parse(raw)
  const initial = {
    admins: [
      {
        id: 'admin-1',
        username: 'admin',
        email: 'admin@example.com',
        contact: '09171234567',
        password: 'password',
        createdAt: new Date().toISOString(),
      },
    ],
    police: [],
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
  return initial
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const api = {
  /**
   * API ENDPOINT: POST /auth/login
   * Authenticate admin user
   * TODO: Replace with: axios.post('/api/auth/login', { usernameOrEmail, password })
   */
  loginAdmin({ usernameOrEmail, password }) {
    return new Promise((resolve, reject) => {
      const data = initData()
      const admin = data.admins.find(
        (a) => (a.email === usernameOrEmail || a.username === usernameOrEmail) && a.password === password,
      )
      setTimeout(() => {
        if (admin) resolve({ ...admin })
        else reject(new Error('Invalid credentials'))
      }, 300)
    })
  },

  /**
   * API ENDPOINT: GET /admin/stats
   * Fetch dashboard statistics
   * TODO: Replace with: axios.get('/api/admin/stats')
   */
  getStats() {
    return new Promise((resolve) => {
      const data = initData()
      const totalPolice = data.police.length
      const totalAdmins = data.admins.length
      const last5 = [...data.police].slice(-5).reverse()
      setTimeout(() => resolve({ totalPolice, totalAdmins, last5 }), 200)
    })
  },

  /**
   * API ENDPOINT: GET /police
   * List all police station accounts
   * TODO: Replace with: axios.get('/api/police')
   */
  listPolice() {
    return new Promise((resolve) => {
      const data = initData()
      setTimeout(() => resolve([...data.police]), 200)
    })
  },

  /**
   * API ENDPOINT: POST /police
   * Create new police station account
   * TODO: Replace with: axios.post('/api/police', payload)
   * Required fields: officeName, email, contact, headName, location
   */
  addPolice(payload) {
    return new Promise((resolve) => {
      const data = initData()
      const newPolice = {
        id: uid(),
        email: payload.email,
        password: payload.password || 'changeme',
        officeName: payload.officeName || '',
        location: payload.location || { lat: 0, lng: 0 },
        contact: payload.contact || '',
        headName: payload.headName || '',
        createdAt: new Date().toISOString(),
      }
      data.police.push(newPolice)
      saveData(data)
      setTimeout(() => resolve({ ...newPolice }), 300)
    })
  },

  /**
   * API ENDPOINT: DELETE /police/:id
   * Remove police station account
   * TODO: Replace with: axios.delete(`/api/police/${id}`)
   */
  removePolice(id) {
    return new Promise((resolve, reject) => {
      const data = initData()
      const idx = data.police.findIndex((p) => p.id === id)
      if (idx === -1) return reject(new Error('Not found'))
      data.police.splice(idx, 1)
      saveData(data)
      setTimeout(() => resolve(true), 200)
    })
  },

  /**
   * API ENDPOINT: PUT /police/:id
   * Update police station account details
   * TODO: Replace with: axios.put(`/api/police/${id}`, updates)
   * Updatable fields: officeName, location, contact, headName
   */
  updatePolice(id, updates) {
    return new Promise((resolve, reject) => {
      const data = initData()
      const idx = data.police.findIndex((p) => p.id === id)
      if (idx === -1) return reject(new Error('Not found'))
      data.police[idx] = { ...data.police[idx], ...updates }
      saveData(data)
      setTimeout(() => resolve({ ...data.police[idx] }), 200)
    })
  },

  /**
   * API ENDPOINT: GET /admin/profile/:email
   * Fetch admin profile information
   * TODO: Replace with: axios.get(`/api/admin/profile/${email}`)
   */
  getAdminProfile(email) {
    return new Promise((resolve, reject) => {
      const data = initData()
      const admin = data.admins.find((a) => a.email === email)
      setTimeout(() => {
        if (!admin) reject(new Error('Not found'))
        else resolve({ ...admin })
      }, 200)
    })
  },

  /**
   * API ENDPOINT: POST /admin/change-password
   * Update admin password
   * TODO: Replace with: axios.post('/api/admin/change-password', { email, newPassword })
   */
  changePassword(email, newPassword) {
    return new Promise((resolve, reject) => {
      const data = initData()
      const idx = data.admins.findIndex((a) => a.email === email)
      if (idx === -1) return reject(new Error('Not found'))
      data.admins[idx].password = newPassword
      saveData(data)
      setTimeout(() => resolve(true), 200)
    })
  },
}

export default api
