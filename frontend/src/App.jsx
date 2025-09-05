import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ElectionProvider } from './contexts/ElectionContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Auth Pages
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ForgotPassword from './components/auth/ForgotPassword';

// Admin Pages
import AdminDashboard from './components/admin/Dashboard';
import VoterManagement from './components/admin/VoterManagement';
import CandidateManagement from './components/admin/CandidateManagement';
import ElectionManagement from './components/admin/ElectionManagement';
import AdminResults from './components/admin/Results';

// Candidate Pages
import CandidateDashboard from './components/candidate/Dashboard';
import CandidateProfile from './components/candidate/Profile';

// Voter Pages
import VoterDashboard from './components/voter/Dashboard';
import Elections from './components/voter/Elections';
import Voting from './components/voter/Voting';
import History from './components/voter/History';

// Common Pages
import Home from './components/common/Home';
import NotFound from './components/common/NotFound';

function App() {
  return (
    <AuthProvider>
      <ElectionProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Admin Routes */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/voters"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                      <VoterManagement />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/candidates"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                      <CandidateManagement />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/elections"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                      <ElectionManagement />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/results"
                  element={
                    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                      <AdminResults />
                    </ProtectedRoute>
                  }
                />

                {/* Candidate Routes */}
                <Route
                  path="/candidate/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['candidate']}>
                      <CandidateDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/candidate/profile"
                  element={
                    <ProtectedRoute allowedRoles={['candidate']}>
                      <CandidateProfile />
                    </ProtectedRoute>
                  }
                />

                {/* Voter Routes */}
                <Route
                  path="/voter/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['voter']}>
                      <VoterDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/voter/elections"
                  element={
                    <ProtectedRoute allowedRoles={['voter']}>
                      <Elections />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/voter/voting/:electionId"
                  element={
                    <ProtectedRoute allowedRoles={['voter']}>
                      <Voting />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/voter/history"
                  element={
                    <ProtectedRoute allowedRoles={['voter']}>
                      <History />
                    </ProtectedRoute>
                  }
                />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ElectionProvider>
    </AuthProvider>
  );
}

export default App;
