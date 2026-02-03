import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css'; // Import the new CSS file

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Active Clubs', value: 12, link: '/clubs' },
    { label: 'Total Members', value: 450, link: '#' },
    { label: 'Pending Requests', value: 5, link: '#' },
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome back, {user?.name || 'Admin'}! 👋</h1>
        <p>Here is what's happening with your clubs today.</p>
      </header>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3 className="stat-label">{stat.label}</h3>
            <p className="stat-value">{stat.value}</p>
            {stat.link !== '#' && (
              <Link to={stat.link} className="stat-link">
                View All →
              </Link>
            )}
          </div>
        ))}
      </div>

      <section className="actions-section">
        <h3>Quick Actions</h3>
        <div className="btn-group">
          <button className="action-btn btn-create">+ Create New Club</button>
          <button className="action-btn btn-report">Generate Report</button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;