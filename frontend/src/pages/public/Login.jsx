import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../../components/common/Icon'

const BASE_URL = (
  import.meta.env.VITE_API_URL ||
  'https://nongalvanized-letisha-unrifted.ngrok-free.dev'
)
  .trim()
  .replace(/\/+$/, '')

const ROLE_CONFIG = {
  farmer: {
    label: 'Farmer',
    idLabel: 'Farmer ID / Mobile Number',
    idPlaceholder: 'e.g. KS-FRM-1024 or 98XXXXXXXX',
    hint: 'Use the ID issued at your local mandi sector.',
    endpoint: '/kisanslot/authentication/farmer-sign-in',
    dashboard: '/farmer/dashboard',
    storageKey: 'farmerId',
  },
  coordinator: {
    label: 'Coordinator',
    idLabel: 'Coordinator ID',
    idPlaceholder: 'e.g. KS-CRD-204',
    hint: 'Assigned by your sector office.',
    endpoint: '/kisanslot/authentication/coordinator-sign-in',
    dashboard: '/coordinator/dashboard',
    storageKey: 'coordinatorId',
  },
  admin: {
    label: 'Admin',
    idLabel: 'Admin ID',
    idPlaceholder: 'e.g. KS-ADM-001',
    hint: 'Central mandi administration access.',
    endpoint: '/kisanslot/authentication/admin-sign-in',
    dashboard: '/admin/dashboard',
    storageKey: 'adminId',
  },
  subadmin: {
    label: 'Sub-Admin',
    idLabel: 'Sub-Admin ID',
    idPlaceholder: 'e.g. KS-SUB-108',
    hint: 'Regional or sector-level sub-admin access.',
    endpoint: '/kisanslot/authentication/sub-admin-sign-in',
    dashboard: '/subadmin/dashboard',
    storageKey: 'subadminId',
  },
}

export default function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState('farmer')
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const currentRole = ROLE_CONFIG[role]

  const handleRoleChange = (e) => {
    setRole(e.target.value)
    setUserId('')
    setPassword('')
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!userId.trim() || !password.trim()) {
      setError('Please enter both your ID and password.')
      return
    }

    setError('')
    setLoading(true)

    try {
      const apiUrl = `${BASE_URL}${currentRole.endpoint}`
      console.log('Calling API:', apiUrl)

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify({
          id: userId.trim(),
          password: password,
          role: role,
        }),
      })

      const data = await response.json()
      console.log('Backend response:', data)
      console.log('response ok', response.ok)
      console.log('data ok', data.token)

      if (!response.ok || !data.token) {
        setError('Invalid ID or password.')
        return
      }

      localStorage.setItem(currentRole.storageKey, data.usr_id)
      localStorage.setItem('token', data.token)
      navigate(currentRole.dashboard, {
        state: { userId: data.usr_id, name: data.token },
      })
    } catch (err) {
      console.error('Login error:', err)
      setError('Unable to reach server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="login-page">
      <div className="container login-container">
        <div className="login-card">
          {/* Brand Header */}
          <div className="login-header">
            <a className="brand" href="/">
              <span className="brand-mark">
                <Icon name="leaf" size={22} />
              </span>
              <span>
                Kisan<span className="brand-accent">Slot</span>
                <small>SMART MANDI MANAGEMENT</small>
              </span>
            </a>
            <h2>Portal Sign In</h2>
            <p>Select your authority role and enter your credentials to continue.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {/* Role Dropdown */}
            <div className="form-group">
              <label htmlFor="role">Select Role</label>
              <select
                id="role"
                name="role"
                value={role}
                onChange={handleRoleChange}
                className="form-control"
              >
                <option value="farmer">Farmer</option>
                <option value="coordinator">Coordinator</option>
                <option value="admin">Admin</option>
                <option value="subadmin">Sub-Admin</option>
              </select>
              <small className="form-hint">{currentRole.hint}</small>
            </div>

            {/* Dynamic ID Field */}
            <div className="form-group">
              <label htmlFor="userId">{currentRole.idLabel}</label>
              <input
                id="userId"
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder={currentRole.idPlaceholder}
                className="form-control"
                autoComplete="username"
              />
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="form-control"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn-login-submit" disabled={loading}>
              {loading ? 'Verifying...' : `Login as ${currentRole.label}`}
            </button>
          </form>

          <button
            type="button"
            className="btn-back-home"
            onClick={() => navigate('/')}
          >
            ← Back to Homepage
          </button>
        </div>
      </div>
    </section>
  )
}