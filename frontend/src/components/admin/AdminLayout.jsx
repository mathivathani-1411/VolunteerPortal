import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, CalendarDays, PlusCircle, Users,
  ClipboardList, LogOut, HandHeart,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import '../../admin.css'

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/admin/activities', label: 'Manage Activities', Icon: CalendarDays },
  { to: '/admin/activities/new', label: 'Add Activity', Icon: PlusCircle },
  { to: '/admin/volunteers', label: 'Manage Volunteers', Icon: Users },
  { to: '/admin/registrations', label: 'Manage Registrations', Icon: ClipboardList },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="side-brand">
          <HandHeart size={22} strokeWidth={2.2} />
          VolunteerHub
        </div>
        <div className="side-label">Admin Panel</div>
        {links.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `side-link${isActive ? ' active' : ''}`}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
        <button className="side-link side-logout" onClick={handleLogout} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', textAlign: 'left' }}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <h1>Admin Panel</h1>
          <div className="topbar-right">
            <span className="admin-name">{user?.name}</span>
            <span className="badge badge-role">ADMIN</span>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
