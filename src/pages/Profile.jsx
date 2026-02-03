import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const { user, login } = useAuth(); // AuthContext
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem('user'));

  const [isSaved, setIsSaved] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: 'Club manager and sports enthusiast.',
  });

  // Prefill form
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username,
        email: user.email,
        bio: user.bio || 'Club manager and sports enthusiast.',
      });
    } else if (storedUser) {
      setFormData({
        username: storedUser.username,
        email: storedUser.email,
        bio: storedUser.bio || 'Club manager and sports enthusiast.',
      });
    }
  }, [user, storedUser]);

  const handleUpdate = (e) => {
    e.preventDefault();

    // Update localStorage
    const updatedUser = { ...storedUser, ...formData };
    localStorage.setItem('user', JSON.stringify(updatedUser));

    // Update AuthContext
    login(updatedUser);

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  if (!user && !storedUser) {
    return (
      <div className="profile-page-wrapper">
        <h2>No user found. Please register first.</h2>
      </div>
    );
  }

  return (
    <div className="profile-page-wrapper">
      <div className="profile-container">
        {/* Back button */}
        <button className="btn-back" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>

        <header className="profile-header">
          <h1>User Profile</h1>
          <p>Update your personal information and public presence.</p>
        </header>

        <div className="profile-grid">
          {/* Left: Summary Card */}
          <div className="card profile-summary">
            <div className="avatar-circle">
              {formData.username.charAt(0)}
            </div>
            <h3>{formData.username}</h3>
            <span className="role-badge">Member</span>
          </div>

          {/* Right: Form Card */}
          <div className="card">
            <form onSubmit={handleUpdate}>
              <div className="profile-form-group">
                <label>Full Name</label>
                <input
                  className="profile-input"
                  type="text"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                />
              </div>

              <div className="profile-form-group">
                <label>Email Address</label>
                <input
                  className="profile-input"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="profile-form-group">
                <label>Bio</label>
                <textarea
                  className="profile-textarea"
                  rows="4"
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%' }}
              >
                {isSaved ? '✓ Profile Updated' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
