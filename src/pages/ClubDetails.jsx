import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './ClubDetails.css';

export default function ClubDetails() {
  const { clubId } = useParams();
  
  return (
    <div className="management-container">
      <div className="management-card">
        <h1>🛡️ Club Management</h1>
        <p>You are currently reviewing: <span className="id-badge">ID: {clubId}</span></p>
        
        <div className="action-group">
          <Link to={`/clubs/${clubId}/members`} className="btn btn-primary">
            View Members List
          </Link>
          <Link to="/clubs" className="back-link">
            ← Back to All Clubs
          </Link>
        </div>
      </div>
    </div>
  );
}

// Members Component (Sub-route)
export function Members() {
  const { clubId } = useParams();
  const members = ["John Doe", "Jane Smith", "Alex Johnson", "Sarah Parker"];

  return (
    <div className="management-container">
      <div className="management-card">
        <header style={{ borderBottom: '1px solid #eee', marginBottom: '20px', paddingBottom: '10px' }}>
          <h2>👥 Club Members</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Managing roster for Club {clubId}</p>
        </header>

        <ul className="member-list">
          {members.map((m, i) => (
            <li key={i} className="member-item">
              <div className="member-avatar">{m.charAt(0)}</div>
              <span>{m}</span>
            </li>
          ))}
        </ul>

        <Link to={`/clubs/${clubId}`} className="back-link">
          ← Return to Management
        </Link>
      </div>
    </div>
  );
}