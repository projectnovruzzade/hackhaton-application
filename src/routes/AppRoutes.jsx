import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import UserProfile from '../pages/user/UserProfile';
import FindTeammates from '../pages/user/FindTeammates';
import FindTeams from '../pages/user/FindTeams';
import ProjectSupport from '../pages/user/ProjectSupport';
import CompetitionsTrainings from '../pages/user/CompetitionsTrainings';
import NetworkingEvents from '../pages/user/NetworkingEvents';
import CreatePost from '../pages/user/CreatePost';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Public Only Route Component (redirect to dashboard if logged in)
const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />

      {/* Auth Routes - Only accessible when not logged in */}
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <Login />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <Register />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicOnlyRoute>
            <ForgotPassword />
          </PublicOnlyRoute>
        }
      />

      {/* Protected Routes - Only accessible when logged in */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/find-teammates"
        element={
          <ProtectedRoute>
            <FindTeammates />
          </ProtectedRoute>
        }
      />
      <Route
        path="/find-teams"
        element={
          <ProtectedRoute>
            <FindTeams />
          </ProtectedRoute>
        }
      />
      <Route
        path="/project-support"
        element={
          <ProtectedRoute>
            <ProjectSupport />
          </ProtectedRoute>
        }
      />
      <Route
        path="/competitions-trainings"
        element={
          <ProtectedRoute>
            <CompetitionsTrainings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/networking-events"
        element={
          <ProtectedRoute>
            <NetworkingEvents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/create-post"
        element={
          <ProtectedRoute>
            <CreatePost />
          </ProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
