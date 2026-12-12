import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  if (!user) return null

  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p className="subtitle">Your account information</p>
        </div>
      </div>
      <div className="card">
        <div className="form-group">
          <label>Full Name</label>
          <input className="form-control" value={user.name} disabled />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input className="form-control" value={user.email} disabled />
        </div>
        <div className="form-group">
          <label>Role</label>
          <input className="form-control" value={user.role} disabled />
        </div>
        <p className="text-muted" style={{ fontSize: 13 }}>
          Profile editing is not available. Contact an administrator if you need to update your details.
        </p>
      </div>
    </div>
  )
}
