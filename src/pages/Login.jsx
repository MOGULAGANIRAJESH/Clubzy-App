import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (!storedUser) {
      setError('No registered user found. Please register first.');
      return;
    }

    // Check username/email & password
    if (
      (usernameOrEmail === storedUser.username || usernameOrEmail === storedUser.email) &&
      password === storedUser.password
    ) {
      login(storedUser); // set in AuthContext
      navigate('/dashboard');
    } else {
      setError('Invalid username/email or password');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>🛡️ Clubzy</h1>
        <p>Welcome back! Please login to your account.</p>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username or Email</label>
            <input
              type="text"
              className="login-input"
              placeholder="Enter username or email"
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="login-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <div className="login-footer">
          Don’t have an account?{' '}
          <button
            className="link-button"
            onClick={() => navigate('/register')}
          >
            Register
          </button>
          <br />
          Mock Authentication System • Build v1.0
        </div>
      </div>
    </div>
  );
};

export default Login;
