import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../../components/common/Icon'

const ROLE_LABELS = {
  farmer: 'Farmer',
  coordinator: 'Coordinator',
  admin: 'Admin',
  subadmin: 'Sub-Admin',
}

export default function Register() {
  const navigate = useNavigate()
  const [role, setRole] = useState('farmer')
  const [formData, setFormData] = useState({
    name: '',
    sector: '',
    address: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleRoleChange = (e) => {
    setRole(e.target.value)
    setError('')
    setSuccess('')
    // Reset role-specific fields when switching roles
    setFormData((prev) => ({
      ...prev,
      sector: '',
      address: '',
      phone: '',
      password: '',
      confirmPassword: '',
    }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.name.trim()) {
      setError('Please enter your full name.')
      return
    }

    if (role !== 'admin' && !formData.sector.trim()) {
      setError('Please enter your sector.')
      return
    }

    if (role === 'farmer' && !formData.address.trim()) {
      setError('Please enter your address.')
      return
    }

    if (!formData.phone.trim()) {
      setError('Please enter your phone number.')
      return
    }

    if (!formData.password || !formData.confirmPassword) {
      setError('Please enter and confirm your password.')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    // Build payload tailored to the selected role
    const payload = {
      name: formData.name.trim(),
      role,
      ...(role !== 'admin' && { sector: formData.sector.trim() }),
      ...(role === 'farmer' && { address: formData.address.trim() }),
      phone: formData.phone.trim(),
      password: formData.password,
    }

    console.log('Registration submitted:', payload)
    setSuccess(`Registration details submitted for ${ROLE_LABELS[role]}!`)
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
            <h2>Create Account</h2>
            <p>Select your role and fill in your details to register.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {/* Name (always shown first) */}
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="form-control"
              />
            </div>

            {/* Role Dropdown */}
            <div className="form-group">
              <label htmlFor="role">Role</label>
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
                <option value="subadmin">Sub Admin</option>
              </select>
            </div>

            {/* Sector: shown for Farmer, Coordinator, SubAdmin */}
            {(role === 'farmer' || role === 'coordinator' || role === 'subadmin') && (
              <div className="form-group">
                <label htmlFor="sector">Sector</label>
                <input
                  id="sector"
                  name="sector"
                  type="text"
                  value={formData.sector}
                  onChange={handleChange}
                  placeholder="Enter your sector"
                  className="form-control"
                />
              </div>
            )}

            {/* Address: shown only for Farmer */}
            {role === 'farmer' && (
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  rows={2}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your village / full address"
                  className="form-control"
                />
              </div>
            )}

            {/* Phone Number */}
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 98XXXXXXXX"
                className="form-control"
              />
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="form-control"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className="form-control"
              />
            </div>

            {error && <p className="form-error">{error}</p>}
            {success && <p style={{ color: '#2e7d32', fontSize: '0.88rem', marginBottom: '1rem' }}>{success}</p>}

            <button type="submit" className="btn-login-submit">
              Register as {ROLE_LABELS[role]}
            </button>

            <button
              type="button"
              className="btn-register-link"
              onClick={() => navigate('/login')}
            >
              Already a User? Login
            </button>

            <button
              type="button"
              className="btn-back-home"
              onClick={() => navigate('/')}
            >
              ← Back to Homepage
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}