import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { HandHeart, Eye, EyeOff } from 'lucide-react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'
import '../../auth.css'

export default function VolunteerRegister() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()

  if (!authLoading && user) {
    return <Navigate to={user.role === 'ADMIN' ? '/admin/dashboard' : '/activities'} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setError('')

    const fieldErrors = {}
    if (!name.trim()) fieldErrors.name = 'Name is required'
    if (password.length < 6) fieldErrors.password = 'Password must be at least 6 characters'
    if (password !== confirm) fieldErrors.confirm = 'Passwords do not match'
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }

    setLoading(true)
    try {
      // Backend always assigns USER role — there is no role field in this form.
      await api.post('/auth/register', { name: name.trim(), email, password })
      navigate('/volunteer/login', { state: { registered: true }, replace: true })
    } catch (err) {
      const data = err.response?.data
      if (data?.errors) {
        setErrors(data.errors)
      } else {
        setError(data?.message || 'Registration failed. Please try again.')
      }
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
        <h1>Create Your Account</h1>
        <p className="subtitle">Join our community and start making a difference.</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name" type="text" className="form-control" required
              value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email" type="email" className="form-control" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <div className="input-with-icon">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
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
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <div className="input-with-icon">
              <input
                id="reg-confirm"
                type={showConfirm ? 'text' : 'password'}
                className="form-control" required
                value={confirm} onChange={(e) => setConfirm(e.target.value)}
                placeholder="Repeat password"
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowConfirm((s) => !s)}
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirm && <div className="form-error">{errors.confirm}</div>}
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Volunteer Account'}
          </button>
        </form>
        <p className="auth-footer">
          Already have an account? <Link to="/volunteer/login">Login</Link>
        </p>
      </div>
    </div>
  )
}
