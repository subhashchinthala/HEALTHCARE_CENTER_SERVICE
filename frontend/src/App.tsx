import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { Dashboard } from './pages/Dashboard'
import { Patients } from './pages/Patients'
import { PatientForm } from './pages/PatientForm'
import { PatientDetails } from './pages/PatientDetails'
import { Doctors } from './pages/Doctors'
import { DoctorForm } from './pages/DoctorForm'
import { DoctorDetails } from './pages/DoctorDetails'
import { Mappings } from './pages/Mappings'
import { MappingForm } from './pages/MappingForm'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/patients" element={
              <ProtectedRoute>
                <Layout>
                  <Patients />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/patients/new" element={
              <ProtectedRoute>
                <Layout>
                  <PatientForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/patients/:id" element={
              <ProtectedRoute>
                <Layout>
                  <PatientDetails />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/patients/:id/edit" element={
              <ProtectedRoute>
                <Layout>
                  <PatientForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/doctors" element={
              <ProtectedRoute>
                <Layout>
                  <Doctors />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/doctors/new" element={
              <ProtectedRoute>
                <Layout>
                  <DoctorForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/doctors/:id" element={
              <ProtectedRoute>
                <Layout>
                  <DoctorDetails />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/doctors/:id/edit" element={
              <ProtectedRoute>
                <Layout>
                  <DoctorForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/mappings" element={
              <ProtectedRoute>
                <Layout>
                  <Mappings />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/mappings/new" element={
              <ProtectedRoute>
                <Layout>
                  <MappingForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            {/* Redirect to dashboard for any other route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
