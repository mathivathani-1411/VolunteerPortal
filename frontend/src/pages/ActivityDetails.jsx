import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'

export default function ActivityDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activity, setActivity] = useState(null)
  const [myRegistration, setMyRegistration] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const load = () => {
    api.get(`/activities/${id}`)
      .then((res) => setActivity(res.data))
      .catch(() => setError('Activity not found.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (user) {
      api.get('/registrations/my')
        .then((res) => {
          const match = res.data.find((r) => r.activityId === Number(id))
          setMyRegistration(match || null)
        })
        .catch(() => {})
    }
  }, [user, id])

  const handleRegister = async () => {
    if (!user) {
      navigate('/volunteer/login', { state: { from: { pathname: `/activities/${id}` } } })
      return
    }
    setActionLoading(true)
    setError('')
    setMessage('')
    try {
      const res = await api.post(`/registrations/${id}`)
      setMyRegistration(res.data)
      setMessage('Registration submitted! Status: PENDING — an admin will review it soon.')
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleCancel = async () => {
    setActionLoading(true)
    setError('')
    setMessage('')
    try {
      const res = await api.put(`/registrations/${myRegistration.id}/cancel`)
      setMyRegistration(res.data)
      setMessage('Registration cancelled.')
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Cancellation failed.')
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) return <div className="empty-state"><p>Loading...</p></div>
  if (error && !activity) return <div className="alert alert-error">{error}</div>
  if (!activity) return null

  const date = new Date(activity.activityDate)
  const full = activity.spotsRemaining <= 0
  const active = myRegistration && ['PENDING', 'APPROVED'].includes(myRegistration.status)

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <Link to="/activities" className="text-muted">← Back to activities</Link>
      <div className="card mt-2">
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <span className="badge badge-role">{activity.category}</span>
          {full && <span className="badge badge-rejected">Full</span>}
        </div>
        <h1 className="card-title mt-2">{activity.title}</h1>
        <div className="activity-meta" style={{ fontSize: 15 }}>
          <span>📍 {activity.location}</span>
          <span>📅 {date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span>🕐 {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <p style={{ whiteSpace: 'pre-wrap' }}>{activity.description}</p>

        <div className="card" style={{ background: 'var(--primary-light)', boxShadow: 'none', marginTop: 16 }}>
          <div className="flex" style={{ justifyContent: 'space-between' }}>
            <span>
              <strong>{activity.approvedCount}</strong> of <strong>{activity.maxVolunteers}</strong> spots filled
            </span>
            <span className={`spots${full ? ' full' : ''}`}>
              {activity.spotsRemaining} spot{activity.spotsRemaining === 1 ? '' : 's'} remaining
            </span>
          </div>
        </div>

        {error && <div className="alert alert-error mt-2">{error}</div>}
        {message && <div className="alert alert-success mt-2">{message}</div>}

        <div className="mt-3 flex">
          {active ? (
            <>
              <span>Your registration status: <StatusBadge status={myRegistration.status} /></span>
              <button className="btn btn-danger btn-sm" onClick={handleCancel} disabled={actionLoading}>
                Cancel Registration
              </button>
            </>
          ) : myRegistration && ['REJECTED', 'CANCELLED'].includes(myRegistration.status) ? (
            <>
              <span className="text-muted">Last status: <StatusBadge status={myRegistration.status} /></span>
              {!full && (
                <button className="btn btn-primary btn-sm" onClick={handleRegister} disabled={actionLoading}>
                  Register Again
                </button>
              )}
            </>
          ) : (
            <button className="btn btn-primary" onClick={handleRegister} disabled={actionLoading || full}>
              {full ? 'Activity Full' : actionLoading ? 'Registering...' : 'Register as Volunteer'}
            </button>
          )}
          {!user && <span className="text-muted">Login to register for this activity.</span>}
        </div>
      </div>
    </div>
  )
}
