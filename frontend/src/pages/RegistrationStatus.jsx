import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import StatusBadge from '../components/StatusBadge'

const STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']

export default function RegistrationStatus() {
  const [registrations, setRegistrations] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/registrations/my')
      .then((res) => setRegistrations(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'ALL' ? registrations : registrations.filter((r) => r.status === filter)

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = registrations.filter((r) => r.status === s).length
    return acc
  }, {})

  if (loading) return <div className="empty-state"><p>Loading...</p></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Registration Status</h1>
          <p className="subtitle">See the status of all your volunteer requests</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{counts.PENDING}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{counts.APPROVED}</div>
          <div className="stat-label">Approved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{counts.REJECTED}</div>
          <div className="stat-label">Rejected</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{counts.CANCELLED}</div>
          <div className="stat-label">Cancelled</div>
        </div>
      </div>

      <div className="flex mb-2">
        <button
          className={`btn btn-sm ${filter === 'ALL' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setFilter('ALL')}
        >
          All ({registrations.length})
        </button>
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(s)}
          >
            {s} ({counts[s]})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <h3>Nothing here</h3>
          <p>No registrations with this status. <Link to="/activities">Find an activity</Link> to volunteer.</p>
        </div>
      ) : (
        <div className="card-grid">
          {filtered.map((r) => (
            <div className="card" key={r.id}>
              <div className="flex" style={{ justifyContent: 'space-between' }}>
                <StatusBadge status={r.status} />
                <span className="text-muted" style={{ fontSize: 13 }}>
                  {new Date(r.registeredAt).toLocaleDateString()}
                </span>
              </div>
              <h3 className="card-title mt-2">
                <Link to={`/activities/${r.activityId}`}>{r.activityTitle}</Link>
              </h3>
              <p className="card-subtitle">
                Activity date: {new Date(r.activityDate).toLocaleDateString()}
              </p>
              {r.status === 'PENDING' && (
                <p className="text-muted" style={{ fontSize: 13 }}>
                  Awaiting admin approval.
                </p>
              )}
              {r.status === 'REJECTED' && (
                <p className="text-muted" style={{ fontSize: 13 }}>
                  This request was rejected by an administrator.
                </p>
              )}
              {r.status === 'APPROVED' && (
                <p className="text-muted" style={{ fontSize: 13 }}>
                  You're confirmed — see you there!
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
