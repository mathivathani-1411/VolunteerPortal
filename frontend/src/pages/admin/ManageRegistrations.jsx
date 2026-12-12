import { useEffect, useState } from 'react'
import api from '../../api/axios'
import StatusBadge from '../../components/StatusBadge'

export default function ManageRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [actionId, setActionId] = useState(null)
  const [filter, setFilter] = useState('ALL')

  const load = () => {
    api.get('/admin/registrations')
      .then((res) => setRegistrations(res.data))
      .catch(() => setError('Failed to load registrations.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleAction = async (id, action) => {
    setActionId(id)
    setError('')
    setMessage('')
    try {
      await api.put(`/admin/registrations/${id}/${action}`)
      setMessage(`Registration ${action === 'approve' ? 'approved' : 'rejected'} successfully.`)
      load()
    } catch (err) {
      setError(err.response?.data?.message || `Failed to ${action} registration.`)
    } finally {
      setActionId(null)
    }
  }

  if (loading) return <div className="empty-state"><p>Loading...</p></div>

  const filtered = filter === 'ALL' ? registrations : registrations.filter((r) => r.status === filter)
  const pendingCount = registrations.filter((r) => r.status === 'PENDING').length

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Manage Registrations</h1>
          <p className="subtitle">
            {pendingCount} pending request{pendingCount === 1 ? '' : 's'} awaiting review
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="flex mb-2">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'].map((s) => (
          <button
            key={s}
            className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state"><p>No registrations found.</p></div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Volunteer</th>
                <th>Activity</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>
                    {r.userName}
                    <div className="text-muted" style={{ fontSize: 12 }}>{r.userEmail}</div>
                  </td>
                  <td>{r.activityTitle}</td>
                  <td>{new Date(r.registeredAt).toLocaleString()}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>{new Date(r.registeredAt).toLocaleDateString()}</td>
                  <td className="flex">
                    {r.status === 'PENDING' && (
                      <>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleAction(r.id, 'approve')}
                          disabled={actionId === r.id}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleAction(r.id, 'reject')}
                          disabled={actionId === r.id}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {r.status !== 'PENDING' && r.status !== 'CANCELLED' && (
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => handleAction(r.id, 'reject')}
                        disabled={actionId === r.id}
                      >
                        Reject
                      </button>
                    )}
                    {(r.status === 'CANCELLED' || r.status === 'REJECTED') && (
                      <span className="text-muted" style={{ fontSize: 13 }}>—</span>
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
