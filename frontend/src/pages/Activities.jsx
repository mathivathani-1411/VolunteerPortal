import { useEffect, useState, useCallback } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import ActivityCard from '../components/ActivityCard'

export default function Activities() {
  const { user } = useAuth()
  const [activities, setActivities] = useState([])
  const [myRegs, setMyRegs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadRegs = useCallback(() => {
    if (user?.role === 'USER') {
      api.get('/registrations/my').then((res) => setMyRegs(res.data)).catch(() => {})
    }
  }, [user])

  useEffect(() => {
    api
      .get('/activities')
      .then((res) => setActivities(res.data))
      .catch(() => setError('Failed to load activities.'))
      .finally(() => setLoading(false))
    loadRegs()
  }, [loadRegs])

  const refresh = () => {
    api.get('/activities').then((res) => setActivities(res.data)).catch(() => {})
    loadRegs()
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Volunteer Activities</h1>
          <p className="subtitle">Find an opportunity and lend a hand</p>
        </div>
      </div>

      {loading && <div className="empty-state"><p>Loading activities...</p></div>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && activities.length === 0 && (
        <div className="card empty-state">
          <h3>No activities yet</h3>
          <p>Check back soon — new volunteer opportunities are posted regularly.</p>
        </div>
      )}

      <div className="card-grid">
        {activities.map((a) => (
          <ActivityCard key={a.id} activity={a} userRegs={myRegs} onRegistered={refresh} />
        ))}
      </div>
    </div>
  )
}
