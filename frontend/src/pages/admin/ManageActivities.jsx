import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Eye } from 'lucide-react'
import api from '../../api/axios'

export default function ManageActivities() {
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [deleting, setDeleting] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('ALL')
  const location = useLocation()

  const load = () => {
    api.get('/activities')
      .then((res) => setActivities(res.data))
      .catch(() => setError('Failed to load activities.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    if (location.state?.success) {
      setSuccess(location.state.success)
      window.history.replaceState({}, '')
    }
  }, [location.state])

  const categories = useMemo(
    () => ['ALL', ...new Set(activities.map((a) => a.category))],
    [activities]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return activities.filter((a) => {
      const matchesSearch = !q ||
        a.title.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      const matchesCategory = category === 'ALL' || a.category === category
      return matchesSearch && matchesCategory
    })
  }, [activities, search, category])

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete activity "${title}"?\n\nAll registrations for this activity will also be removed.`)) return
    setDeleting(id)
    setError('')
    setSuccess('')
    try {
      await api.delete(`/activities/${id}`)
      setSuccess(`Activity "${title}" deleted successfully.`)
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete activity.')
    } finally {
      setDeleting(null)
    }
  }

  if (loading) return <div className="empty-state"><p>Loading...</p></div>

  return (
    <div>
      <div className="filter-bar">
        <input
          type="text"
          className="form-control"
          placeholder="Search by title, location, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-control"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ maxWidth: 200 }}
        >
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <Link to="/admin/activities/new" className="btn btn-primary">+ Add Activity</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <h3>{activities.length === 0 ? 'No activities yet' : 'No matching activities'}</h3>
          <p>
            {activities.length === 0
              ? <><Link to="/admin/activities/new">Create your first activity</Link>.</>
              : 'Try a different search term or category.'}
          </p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Activity Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Activity Date</th>
                <th>Max Volunteers</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.title}</td>
                  <td><span className="badge badge-role">{a.category}</span></td>
                  <td>{a.location}</td>
                  <td>{new Date(a.activityDate).toLocaleString()}</td>
                  <td>{a.maxVolunteers}</td>
                  <td className="flex">
                    <Link to={`/activities/${a.id}`} className="btn btn-outline btn-sm" title="View">
                      <Eye size={14} /> View
                    </Link>
                    <Link to={`/admin/activities/${a.id}/edit`} className="btn btn-outline btn-sm">Edit</Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(a.id, a.title)}
                      disabled={deleting === a.id}
                    >
                      {deleting === a.id ? 'Deleting...' : 'Delete'}
                    </button>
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
