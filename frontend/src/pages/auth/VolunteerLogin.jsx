import { useState } from 'react'
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom'
import { HandHeart, Eye, EyeOff } from 'lucide-react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'
import '../../auth.css'

export default function VolunteerLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, user, loading: authLoading, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname
  const registered = location.state?.registered

  if (!authLoading && user) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin/dashboard' : '/activities'} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await login(email, password)
      if (data.role === 'ADMIN') {
        // Admin credentials don't belong on the volunteer page
        logout()
        setError('This is an admin account. Please use the Admin Login page.')
        return
      }
      navigate(from && from !== '/' ? from : '/activities', { replace: true })
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <div className="auth-logo">
          <HandHeart size={26} strokeWidth={2.2} />
          VolunteerHub
        </div>
        <h1>Welcome Back, Volunteer!</h1>
        <p className="subtitle">Login to explore volunteering opportunities.</p>
        {registered && (
          <div className="alert alert-success">Account created successfully! Please log in.</div>
        )}
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="vol-email">Email</label>
            <input
              id="vol-email" type="email" className="form-control" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="vol-password">Password</label>
            <div className="input-with-icon">
              <input
                id="vol-password"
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
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
        <p className="auth-footer">
          Don't have an account? <Link to="/volunteer/register">Register here.</Link>
        </p>
        <p className="auth-footer" style={{ marginTop: 8 }}>
          <Link to="/admin/login" style={{ fontSize: 13 }}>Admin Login →</Link>
        </p>
      </div>
    </div>
  )
}
