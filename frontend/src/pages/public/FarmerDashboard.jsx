import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../../components/common/Icon'

export default function FarmerDashboard() {
  const location = useLocation()
  const navigate = useNavigate()

  // Get farmerId from navigation state or fallback to localStorage
  const farmerId =
    location.state?.userId || localStorage.getItem('farmerId') || 'Unknown ID'

  const handleLogout = () => {
    localStorage.removeItem('farmerId')
    navigate('/login')
  }

  return (
    <section className="login-page">
      <div className="container login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="brand" style={{ justifyContent: 'center' }}>
              <span className="brand-mark">
                <Icon name="leaf" size={22} />
              </span>
              <span>
                Kisan<span className="brand-accent">Slot</span>
                <small>FARMER PORTAL</small>
              </span>
            </div>
            <h2>Welcome, Farmer!</h2>
            <p>Login successful. You are signed in to your mandi dashboard.</p>
          </div>

          <div
            style={{
              background: '#eaf4eb',
              border: '1px solid #b7dfc0',
              borderRadius: '8px',
              padding: '1rem',
              textAlign: 'center',
              marginBottom: '1.5rem',
            }}
          >
            <small style={{ color: '#4f5d56', display: 'block', marginBottom: '0.25rem' }}>
              Your Farmer ID
            </small>
            <strong style={{ fontSize: '1.35rem', color: '#2e7d32', letterSpacing: '0.5px' }}>
              {farmerId}
            </strong>
          </div>

          <button
            type="button"
            className="btn-login-submit"
            onClick={handleLogout}
          >
            Logout
          </button>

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