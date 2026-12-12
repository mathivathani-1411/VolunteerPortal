import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import VolunteerLogin from './pages/auth/VolunteerLogin'
import VolunteerRegister from './pages/auth/VolunteerRegister'
import AdminLogin from './pages/auth/AdminLogin'
import Activities from './pages/Activities'
import ActivityDetails from './pages/ActivityDetails'
import UserDashboard from './pages/UserDashboard'
import MyRegistrations from './pages/MyRegistrations'
import RegistrationStatus from './pages/RegistrationStatus'
import Profile from './pages/Profile'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageActivities from './pages/admin/ManageActivities'
import AddActivity from './pages/admin/AddActivity'
import EditActivity from './pages/admin/EditActivity'
import ManageVolunteers from './pages/admin/ManageVolunteers'
import ManageRegistrations from './pages/admin/ManageRegistrations'

function AppRoutes() {
  const location = useLocation()
  // The landing page has its own navbar/footer
  const isLanding = location.pathname === '/'

  return (
    <div className="app-shell">
      {!isLanding && <Navbar />}
      <main className="main-content" style={isLanding ? { maxWidth: 'none', padding: 0 } : {}}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/volunteer/login" element={<VolunteerLogin />} />
          <Route path="/volunteer/register" element={<VolunteerRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          {/* Backwards-compatible redirects */}
          <Route path="/login" element={<Navigate to="/volunteer/login" replace />} />
          <Route path="/register" element={<Navigate to="/volunteer/register" replace />} />

          {/* Protected: any logged-in user (USER or ADMIN) */}
          <Route path="/activities" element={
            <ProtectedRoute><Activities /></ProtectedRoute>
          } />
          <Route path="/activities/:id" element={
            <ProtectedRoute><ActivityDetails /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />

          {/* USER role only */}
          <Route path="/dashboard" element={
            <ProtectedRoute role="USER"><UserDashboard /></ProtectedRoute>
          } />
          <Route path="/my-registrations" element={
            <ProtectedRoute role="USER"><MyRegistrations /></ProtectedRoute>
          } />
          <Route path="/registration-status" element={
            <ProtectedRoute role="USER"><RegistrationStatus /></ProtectedRoute>
          } />

          {/* ADMIN role only — nested under the admin sidebar layout */}
          <Route path="/admin" element={
            <ProtectedRoute role="ADMIN"><AdminLayout /></ProtectedRoute>
          }>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="activities" element={<ManageActivities />} />
            <Route path="activities/new" element={<AddActivity />} />
            <Route path="activities/:id/edit" element={<EditActivity />} />
            <Route path="volunteers" element={<ManageVolunteers />} />
            <Route path="registrations" element={<ManageRegistrations />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isLanding && (
        <footer className="footer">
          VolunteerHub — connecting volunteers with their community
        </footer>
      )}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
