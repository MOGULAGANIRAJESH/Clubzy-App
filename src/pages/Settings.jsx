import React, { useState } from 'react';
import './Settings.css';

const Settings = () => {
  const [settings, setSettings] = useState({
    darkMode: false,
    publicProfile: true,
    twoFactor: false,
    language: 'English',
    sessionTimeout: '30'
  });

  const [feedback, setFeedback] = useState(false);

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setFeedback(true);
    setTimeout(() => setFeedback(false), 2000);
  };

  return (
    <div className="settings-page-wrapper">
      <div className="settings-container">
        <header className="settings-header">
          <h1>Application Settings</h1>
          <p>Configure your dashboard preferences and account security.</p>
        </header>

        <div className="grid">
          {/* Preference Card */}
          <div className="card">
            <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' }}>
              Preferences
            </h3>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Dark Mode</h4>
                <p>Adjust the theme for night usage.</p>
              </div>
              <button 
                onClick={() => toggleSetting('darkMode')} 
                className={`toggle-btn ${settings.darkMode ? 'toggle-on' : 'toggle-off'}`}
              >
                {settings.darkMode ? 'ON' : 'OFF'}
              </button>
            </div>
            {/* ... other preference rows ... */}
          </div>

          {/* Security Card */}
          <div className="card">
            <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' }}>
              Security
            </h3>
            <div className="setting-row">
              <div className="setting-info">
                <h4>Two-Factor Auth</h4>
                <p>Add an extra layer of security.</p>
              </div>
              <button 
                onClick={() => toggleSetting('twoFactor')} 
                className={`toggle-btn ${settings.twoFactor ? 'toggle-on' : 'toggle-off'}`}
              >
                {settings.twoFactor ? 'ON' : 'OFF'}
              </button>
            </div>
            {/* ... other security rows ... */}
          </div>
        </div>

        <div className="save-footer">
          <button onClick={handleSave} className="btn btn-primary" style={{ minWidth: '160px' }}>
            {feedback ? '✓ Changes Saved' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;