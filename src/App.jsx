import { BrowserRouter, Routes, Route, Navigate, Link, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clubs from './pages/Clubs';
import ClubDetails from './pages/ClubDetails';
import Members from './pages/Members';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Sidebar Layout for authenticated pages
const SidebarLayout = () => {
  const { logout } = useAuth();
  return (
    <div className="layout-container">
      <div className="sidebar">
        <h2>Clubzy</h2>
        <nav style={{ flex: 1 }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/clubs">Clubs</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/settings">Settings</Link>
        </nav>
        <button
          onClick={logout}
          className="btn btn-primary"
          style={{ background: '#ef4444' }}
        >
          Logout
        </button>
      </div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<SidebarLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/clubs" element={<Clubs />} />
              <Route path="/clubs/:clubId" element={<ClubDetails />} />
              <Route path="/clubs/:clubId/members" element={<Members />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* 404 Not Found */}
          <Route
            path="*"
            element={
              <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
                <h1>404 Not Found</h1>
                <Link to="/">Go Home</Link>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
