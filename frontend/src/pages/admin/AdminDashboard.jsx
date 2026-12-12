import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, CalendarDays, ClipboardList, Clock, CheckCircle2, XCircle,
} from 'lucide-react'
import api from '../../api/axios'
import StatusBadge from '../../components/StatusBadge'

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/admin/dashboard')
      .then((res) => setData(res.data))
      .catch(() => setError('Failed to load dashboard.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="empty-state"><p>Loading dashboard...</p></div>
  if (error) return <div className="alert alert-error">{error}</div>
  if (!data) return null

  const stats = [
    { label: 'Total Volunteers', value: data.totalUsers, Icon: Users, cls: '' },
    { label: 'Total Activities', value: data.totalActivities, Icon: CalendarDays, cls: 'green' },
    { label: 'Total Registrations', value: data.totalRegistrations, Icon: ClipboardList, cls: '' },
    { label: 'Pending', value: data.pendingRegistrations, Icon: Clock, cls: 'amber' },
    { label: 'Approved', value: data.approvedRegistrations, Icon: CheckCircle2, cls: 'green' },
    { label: 'Rejected', value: data.rejectedRegistrations, Icon: XCircle, cls: 'red' },
  ]

  return (
    <div>
      <div className="admin-stats">
        {stats.map(({ label, value, Icon, cls }) => (
          <div className="admin-stat" key={label}>
            <div className={`stat-icon ${cls}`}><Icon size={22} /></div>
            <div>
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Recent Registrations</h2>
        <Link to="/admin/registrations" className="btn btn-outline btn-sm">View All</Link>
      </div>

      {data.recentRegistrations.length === 0 ? (
        <div className="card empty-state"><p>No registrations yet.</p></div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Volunteer</th><th>Activity</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {data.recentRegistrations.map((r) => (
                <tr key={r.id}>
                  <td>{r.userName} <span className="text-muted">({r.userEmail})</span></td>
                  <td>{r.activityTitle}</td>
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
