import React from 'react';
import { Link } from 'react-router-dom';
import './Clubs.css'; // Importing the separate CSS

const MOCK_CLUBS = [
  { 
    id: '1', 
    name: 'Tech Pioneers', 
    category: 'Technology', 
    description: 'A community for developers and tech enthusiasts exploring the edge of innovation.',
    memberCount: 124 
  },
  { 
    id: '2', 
    name: 'Fitness First', 
    category: 'Health', 
    description: 'Group workouts, nutrition tips, and marathon training for all fitness levels.',
    memberCount: 85 
  },
  { 
    id: '3', 
    name: 'Creative Canvas', 
    category: 'Arts', 
    description: 'Weekly painting sessions and digital art workshops in a supportive environment.',
    memberCount: 42 
  }
];

const Clubs = () => {
  return (
    <div className="clubs-container">
      <div className="clubs-header">
        <h1>Explore Clubs</h1>
        <p>Manage existing clubs or discover new communities within the organization.</p>
      </div>

      {MOCK_CLUBS.length > 0 ? (
        <div className="clubs-grid">
          {MOCK_CLUBS.map((club) => (
            <div key={club.id} className="club-card">
              <div className="club-body">
                <span className="category-badge">{club.category}</span>
                <h3 className="club-name">{club.name}</h3>
                <p className="club-desc">{club.description}</p>
              </div>

              <div className="club-footer">
                <span className="member-tag">
                  👥 {club.memberCount} Members
                </span>
                <Link to={`/clubs/${club.id}`} className="manage-btn">
                  Manage
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No clubs found.</h3>
          <p>Try creating a new club to get started with your community.</p>
        </div>
      )}
    </div>
  );
};

export default Clubs;