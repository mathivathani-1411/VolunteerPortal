import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')

  useEffect(() => {
    // Validate the stored token on first load
    if (!token) {
      setLoading(false)
      return
    }
    api
      .get('/registrations/my')
      .then(() => setLoading(false))
      .catch((err) => {
        // 403 means the token is valid but this endpoint is USER-only
        // (e.g. an ADMIN session) — keep the session. 401 means invalid/expired.
        if (err.response?.status === 403) {
          setLoading(false)
          return
        }
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const saveSession = (data) => {
    localStorage.setItem('token', data.token)
    const userData = {
      userId: data.userId,
      name: data.name,
      email: data.email,
      role: data.role,
    }
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
  }

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    saveSession(res.data)
    return res.data
  }

  const register = async (name, email, password) => {
    const res = await api.post('/auth/register', { name, email, password })
    saveSession(res.data)
    return res.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    setSession: saveSession,
    isAdmin: user?.role === 'ADMIN',
    isUser: user?.role === 'USER',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
