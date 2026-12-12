import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../api/axios'

// Shared form for both Add and Edit activity pages
export default function ActivityForm() {
  const { id } = useParams() // present when editing
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    activityDate: '',
    maxVolunteers: 10,
  })
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isEdit) return
    api.get(`/activities/${id}`)
      .then((res) => {
        const a = res.data
        // Convert ISO datetime to the format required by datetime-local input
        const local = a.activityDate ? a.activityDate.slice(0, 16) : ''
        setForm({
          title: a.title,
          description: a.description,
          category: a.category,
          location: a.location,
          activityDate: local,
          maxVolunteers: a.maxVolunteers,
        })
      })
      .catch(() => setError('Failed to load activity.'))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: name === 'maxVolunteers' ? Number(value) : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setError('')
    setSaving(true)

    // Send activityDate as ISO LocalDateTime (no timezone) for Spring Boot
    const payload = { ...form, activityDate: form.activityDate }

    try {
      if (isEdit) {
        await api.put(`/activities/${id}`, payload)
        navigate('/admin/activities', {
          state: { success: 'Activity updated successfully.' },
        })
      } else {
        await api.post('/activities', payload)
        navigate('/admin/activities', {
          state: { success: 'Activity published successfully.' },
        })
      }
    } catch (err) {
      const data = err.response?.data
      if (data?.errors) {
        setErrors(data.errors)
      } else {
        setError(data?.message || 'Failed to save activity.')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="empty-state"><p>Loading...</p></div>

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <h1>{isEdit ? 'Edit Activity' : 'Add New Activity'}</h1>
          <p className="subtitle">
            {isEdit ? 'Update the activity details' : 'Create a new volunteer opportunity'}
          </p>
        </div>
      </div>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" className="form-control" required
              value={form.title} onChange={handleChange} />
            {errors.title && <div className="form-error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" className="form-control" required
              value={form.description} onChange={handleChange}
              placeholder="What will volunteers do? What should they bring?" />
            {errors.description && <div className="form-error">{errors.description}</div>}
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input id="category" name="category" className="form-control" required
                value={form.category} onChange={handleChange}
                placeholder="e.g. Environment, Education, Health" />
              {errors.category && <div className="form-error">{errors.category}</div>}
            </div>
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input id="location" name="location" className="form-control" required
                value={form.location} onChange={handleChange}
                placeholder="e.g. City Park, Main Street" />
              {errors.location && <div className="form-error">{errors.location}</div>}
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="activityDate">Date & Time</label>
              <input id="activityDate" name="activityDate" type="datetime-local"
                className="form-control" required
                value={form.activityDate} onChange={handleChange} />
              {errors.activityDate && <div className="form-error">{errors.activityDate}</div>}
            </div>
            <div className="form-group">
              <label htmlFor="maxVolunteers">Max Volunteers</label>
              <input id="maxVolunteers" name="maxVolunteers" type="number" min="1"
                className="form-control" required
                value={form.maxVolunteers} onChange={handleChange} />
              {errors.maxVolunteers && <div className="form-error">{errors.maxVolunteers}</div>}
            </div>
          </div>

          <div className="flex">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Update Activity' : 'Publish Activity'}
            </button>
            <button type="button" className="btn btn-outline"
              onClick={() => navigate('/admin/activities')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
