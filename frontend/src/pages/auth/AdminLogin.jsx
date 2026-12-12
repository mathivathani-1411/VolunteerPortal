import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { ShieldCheck, Eye, EyeOff } from 'lucide-react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'
import '../../auth.css'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, loading: authLoading, setSession } = useAuth()
  const navigate = useNavigate()

  if (!authLoading && user?.role === 'ADMIN') {
    return <Navigate to="/admin/dashboard" replace />
  }
  if (!authLoading && user?.role === 'USER') {
    return <Navigate to="/activities" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      if (res.data.role !== 'ADMIN') {
        setError('This account does not have admin access. Please use the Volunteer Login page.')
        return
      }
      setSession(res.data)
      navigate('/admin/dashboard', { replace: true })
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="card auth-card" style={{ borderTop: '4px solid #3157D5' }}>
        <div className="auth-logo" style={{ color: '#3157D5' }}>
          <ShieldCheck size={28} strokeWidth={2.2} />
          VolunteerHub
        </div>
        <span className="badge badge-role" style={{ display: 'block', width: 'fit-content', margin: '0 auto 8px' }}>
          Admin Portal
        </span>
        <h1 style={{ textAlign: 'center' }}>Admin Login</h1>
        <p className="subtitle" style={{ textAlign: 'center' }}>
          Sign in to manage volunteer activities and registrations.
        </p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-email">Admin Email</label>
            <input
              id="admin-email" type="email" className="form-control" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <div className="input-with-icon">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Signing in...' : 'Admin Login'}
          </button>
        </form>
        <p className="auth-footer">
          Volunteer? <Link to="/volunteer/login">Volunteer Login</Link>
        </p>
      </div>
    </div>
  )
}
