import { Link, NavLink } from 'react-router-dom'
import { HandHeart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function LandingNavbar() {
  const { user } = useAuth()

  return (
    <header className="l-nav">
      <div className="l-nav-inner">
        <Link to="/" className="l-logo">
          <HandHeart size={26} strokeWidth={2.2} />
          VolunteerHub
        </Link>
        <nav className="l-nav-links">
          <NavLink to="/" end className="l-nav-link">Home</NavLink>
          <a href="#contact" className="l-nav-link">Contact</a>
        </nav>
        <div className="l-nav-actions">
          {user ? (
            <Link
              to={user.role === 'ADMIN' ? '/admin/dashboard' : '/activities'}
              className="btn btn-primary btn-sm"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/admin/login" className="l-nav-link" style={{ fontSize: 14 }}>Admin</Link>
              <Link to="/volunteer/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/volunteer/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
