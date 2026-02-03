import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Members.css';

const Members = () => {
  const { clubId } = useParams();
  const [members, setMembers] = useState([]);
  const [newMemberName, setNewMemberName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const mockData = {
      '1': ['Alice Wonderland', 'Bob Builder', 'Charlie Brown'],
      '2': ['Dave Smith', 'Eve Online'],
      '3': ['Frank Castle', 'Grace Hopper']
    };
    setMembers(mockData[clubId] || []);
  }, [clubId]);

  const handleAddMember = (e) => {
    e.preventDefault();
    setError('');

    if (newMemberName.trim().length < 3) {
      setError('Member name must be at least 3 characters long.');
      return;
    }

    setMembers([...members, newMemberName.trim()]);
    setNewMemberName('');
  };

  const removeMember = (indexToRemove) => {
    setMembers(members.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="members-container">
      <div className="back-nav">
        <Link to={`/clubs/${clubId}`}>← Back to Club Details</Link>
      </div>

      <div className="members-grid">
        {/* Left Column: Member List */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ margin: 0 }}>Club Members</h2>
            <span className="id-badge">{members.length} Total</span>
          </div>

          {members.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center', padding: '20px' }}>
              No members found in this club.
            </p>
          ) : (
            <ul className="member-list">
              {members.map((member, index) => (
                <li key={index} className="member-row">
                  <div className="member-info">
                    <div className="member-initials">{member.charAt(0)}</div>
                    <span>{member}</span>
                  </div>
                  <button className="remove-btn" onClick={() => removeMember(index)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Column: Add Member Form */}
        <div className="card form-card">
          <h3>Add New Member</h3>
          <p>Invite a new individual to join this club.</p>
          
          <form onSubmit={handleAddMember}>
            <label className="input-label">Full Name</label>
            <input 
              type="text" 
              className="login-input" // Reusing the style from your login if available
              placeholder="e.g. John Doe" 
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
            />
            {error && <p className="error-message">{error}</p>}
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
              Add to Club
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Members;