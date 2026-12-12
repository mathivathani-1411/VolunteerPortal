import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import StatusBadge from './StatusBadge'

export default function ActivityCard({ activity, userRegs = [], onRegistered }) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const full = activity.spotsRemaining <= 0
  const date = new Date(activity.activityDate)
  const myReg = userRegs.find((r) => r.activityId === activity.id) || null
  const hasActive = myReg && ['PENDING', 'APPROVED'].includes(myReg.status)

  const handleRegister = async () => {
    setLoading(true)
    setError('')
    try {
      await api.post(`/registrations/${activity.id}`)
      if (onRegistered) onRegistered()
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.')
      if (onRegistered) onRegistered()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="flex" style={{ justifyContent: 'space-between' }}>
        <span className="badge badge-role">{activity.category}</span>
        {full && <span className="badge badge-rejected">Full</span>}
      </div>
      <h3 className="card-title mt-2">
        <Link to={`/activities/${activity.id}`}>{activity.title}</Link>
      </h3>
      <p className="card-subtitle" style={{
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
      }}>
        {activity.description}
      </p>
      <div className="activity-meta">
        <span>📍 {activity.location}</span>
        <span>📅 {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      {error && <div className="form-error" style={{ marginBottom: 8 }}>{error}</div>}
      <div className="flex" style={{ justifyContent: 'space-between', marginTop: 8 }}>
        <span className={`spots${full ? ' full' : ''}`}>
          {activity.approvedCount}/{activity.maxVolunteers} volunteers
        </span>
        <div className="flex">
          <Link to={`/activities/${activity.id}`} className="btn btn-outline btn-sm">View Details</Link>
          {user?.role === 'USER' && (
            hasActive ? (
              <StatusBadge status={myReg.status} />
            ) : (
              <button
                className="btn btn-primary btn-sm"
                onClick={handleRegister}
                disabled={loading || full}
              >
                {loading ? '...' : full ? 'Full' : myReg ? 'Register Again' : 'Register'}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  )
}
