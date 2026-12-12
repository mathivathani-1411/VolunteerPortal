import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-brand">
          VolunteerHub
        </Link>
        <div className="nav-links">
          {user && (
            <NavLink to="/activities" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Activities
            </NavLink>
          )}
          {isAdmin && (
            <>
              <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} end>
                Dashboard
              </NavLink>
              <NavLink to="/admin/activities" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Manage Activities
              </NavLink>
              <NavLink to="/admin/registrations" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Registrations
              </NavLink>
            </>
          )}
          {user && !isAdmin && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Dashboard
              </NavLink>
              <NavLink to="/my-registrations" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                My Registrations
              </NavLink>
              <NavLink to="/registration-status" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                Status
              </NavLink>
            </>
          )}
          {user ? (
            <div className="nav-user">
              <NavLink to="/profile" className="nav-link">{user.name}</NavLink>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <NavLink to="/volunteer/login" className="nav-link">Login</NavLink>
              <NavLink to="/volunteer/register" className="btn btn-primary btn-sm">Sign Up</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
