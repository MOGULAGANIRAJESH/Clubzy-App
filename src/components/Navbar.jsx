import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      {/* ===== BRAND ===== */}
      <div className="sidebar-brand">
        <span className="brand-icon">🛡️</span>
        <h2>Clubzy</h2>
      </div>

      {/* ===== NAVIGATION ===== */}
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="nav-item">
          <span className="nav-icon">📊</span>
          Dashboard
        </NavLink>

        <NavLink to="/clubs" className="nav-item">
          <span className="nav-icon">🏘️</span>
          Clubs
        </NavLink>

        <NavLink to="/profile" className="nav-item">
          <span className="nav-icon">👤</span>
          Profile
        </NavLink>

        <NavLink to="/settings" className="nav-item">
          <span className="nav-icon">⚙️</span>
          Settings
        </NavLink>

        {/* ===== LOGIN / LOGOUT BELOW SETTINGS ===== */}
        {user ? (
          <button onClick={handleLogout} className="logout-btn-inline">
            <span className="nav-icon">🚪</span>
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="nav-item login-link">
            <span className="nav-icon">🔑</span>
            Login
          </NavLink>
        )}
      </nav>

      {/* ===== FOOTER USER INFO ===== */}
      <div className="sidebar-footer">
        {user && (
          <div className="user-info">
            <span className="user-name">{user?.name || 'Admin User'}</span>
            <span className="user-email">{user?.email}</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Navbar;
