import React, { useState } from "react";
import "./Profile.css";

function Profile() {
  const [alertTypes, setAlertTypes] = useState({
    motion: true,
    door: false,
    fire: false,
  });

  const [channels, setChannels] = useState({
    email: true,
    sms: false,
    popup: true,
  });

  const toggleAlertType = (type) =>
    setAlertTypes({ ...alertTypes, [type]: !alertTypes[type] });

  const toggleChannel = (ch) =>
    setChannels({ ...channels, [ch]: !channels[ch] });

  return (
    <div className="profile-wrapper">
      {/* Header */}
      <div className="profile-header">
        <h1>Team Profile</h1>
        <div className="global-alert">
          <span className="alert-icon">🔔</span>
          <div className="alert-menu">
            <p>No new alerts</p>
          </div>
        </div>
      </div>

      {/* Profile Cards */}
      <div className="team-section">
        <div className="team-card">
          <h3>👩‍💻 Prakash Kumar</h3>
          <p><strong>Role:</strong> Security Guard</p>
          <p><strong>Contact:</strong> prakash.kumar@example.com</p>
          <p><strong>Login History:</strong> Last active 2 hours ago</p>
        </div>

        <div className="team-card">
          <h3>🧑‍💼 Raghav Kumar</h3>
          <p><strong>Role:</strong> Security Guard</p>
          <p><strong>Contact:</strong> raghav.kumar@example.com</p>
          <p><strong>Login History:</strong> Last active yesterday</p>
        </div>
      </div>

      {/* Preferences */}
      <div className="preferences-grid">
        <div className="pref-box">
          <h2>Alert Types</h2>
          {Object.keys(alertTypes).map((type) => (
            <label key={type}>
              <input
                type="checkbox"
                checked={alertTypes[type]}
                onChange={() => toggleAlertType(type)}
              />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </label>
          ))}
        </div>

        <div className="pref-box">
          <h2>Camera / Zone</h2>
          <select>
            <option>Main Entrance</option>
            <option>Lobby</option>
            <option>Parking Area</option>
            <option>Server Room</option>
          </select>
        </div>

        <div className="pref-box">
          <h2>Notification Channels</h2>
          {Object.keys(channels).map((ch) => (
            <label key={ch}>
              <input
                type="checkbox"
                checked={channels[ch]}
                onChange={() => toggleChannel(ch)}
              />
              {ch.toUpperCase()}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;

