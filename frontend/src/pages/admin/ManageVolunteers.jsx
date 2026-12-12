import { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function ManageVolunteers() {
  const [volunteers, setVolunteers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/admin/volunteers')
      .then((res) => setVolunteers(res.data))
      .catch(() => setError('Failed to load volunteers.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="empty-state"><p>Loading volunteers...</p></div>

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}

      {volunteers.length === 0 ? (
        <div className="card empty-state">
          <h3>No volunteers yet</h3>
          <p>Registered users will appear here once they sign up.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Volunteer Name</th>
                <th>Email</th>
                <th>Registrations</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {volunteers.map((v) => (
                <tr key={v.id}>
                  <td>{v.id}</td>
                  <td>{v.name}</td>
                  <td>{v.email}</td>
                  <td>{v.registrationCount}</td>
                  <td><span className="badge badge-role">{v.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
