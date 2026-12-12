import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import ActivityCard from '../components/ActivityCard'
import StatusBadge from '../components/StatusBadge'

export default function UserDashboard() {
  const { user } = useAuth()
  const [activities, setActivities] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    Promise.all([
      api.get('/activities'),
      api.get('/registrations/my'),
    ])
      .then(([actRes, regRes]) => {
        setActivities(actRes.data)
        setRegistrations(regRes.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const activeRegs = registrations.filter((r) => ['PENDING', 'APPROVED'].includes(r.status))
  const pendingCount = registrations.filter((r) => r.status === 'PENDING').length
  const approvedRegs = registrations.filter((r) => r.status === 'APPROVED')

  if (loading) return <div className="empty-state"><p>Loading dashboard...</p></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.name}!</h1>
          <p className="subtitle">Here's your volunteering overview</p>
        </div>
        <Link to="/my-registrations" className="btn btn-primary">My Registrations</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{activities.length}</div>
          <div className="stat-label">Available Activities</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{registrations.length}</div>
          <div className="stat-label">My Registrations</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">Pending Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{approvedRegs.length}</div>
          <div className="stat-label">Approved Activities</div>
        </div>
      </div>

      <h2 className="mt-3 mb-2">Available Activities</h2>
      {activities.length === 0 ? (
        <div className="card empty-state">
          <h3>No activities available</h3>
          <p>Check back soon — new volunteer opportunities are posted regularly.</p>
        </div>
      ) : (
        <div className="card-grid">
          {activities.map((a) => (
            <ActivityCard key={a.id} activity={a} userRegs={registrations} onRegistered={load} />
          ))}
        </div>
      )}

      <h2 className="mt-3 mb-2">My Recent Registrations</h2>
      {activeRegs.length === 0 ? (
        <div className="card empty-state">
          <h3>No active registrations</h3>
          <p>Register for an activity above to get started.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Activity</th><th>Date</th><th>Status</th><th>Registered</th></tr>
            </thead>
            <tbody>
              {activeRegs.slice(0, 5).map((r) => (
                <tr key={r.id}>
                  <td>
                    <Link to={`/activities/${r.activityId}`}>{r.activityTitle}</Link>
                  </td>
                  <td>{new Date(r.activityDate).toLocaleDateString()}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>{new Date(r.registeredAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
