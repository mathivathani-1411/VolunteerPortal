import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import StatusBadge from '../components/StatusBadge'

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [cancelling, setCancelling] = useState(null)

  const load = () => {
    api.get('/registrations/my')
      .then((res) => setRegistrations(res.data))
      .catch(() => setError('Failed to load registrations.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleCancel = async (id) => {
    setCancelling(id)
    setError('')
    setMessage('')
    try {
      await api.put(`/registrations/${id}/cancel`)
      setMessage('Registration cancelled successfully.')
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel registration.')
    } finally {
      setCancelling(null)
    }
  }

  if (loading) return <div className="empty-state"><p>Loading...</p></div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Registrations</h1>
          <p className="subtitle">Track and manage your volunteer sign-ups</p>
        </div>
        <Link to="/activities" className="btn btn-primary">Find Activities</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {registrations.length === 0 ? (
        <div className="card empty-state">
          <h3>No registrations yet</h3>
          <p><Link to="/activities">Browse activities</Link> to register for your first volunteer opportunity.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Activity</th>
                <th>Category</th>
                <th>Activity Date</th>
                <th>Status</th>
                <th>Registered On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r) => (
                <tr key={r.id}>
                  <td><Link to={`/activities/${r.activityId}`}>{r.activityTitle}</Link></td>
                  <td>{r.activityCategory}</td>
                  <td>{new Date(r.activityDate).toLocaleDateString()}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>{new Date(r.registeredAt).toLocaleDateString()}</td>
                  <td>
                    {['PENDING', 'APPROVED'].includes(r.status) && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleCancel(r.id)}
                        disabled={cancelling === r.id}
                      >
                        {cancelling === r.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
