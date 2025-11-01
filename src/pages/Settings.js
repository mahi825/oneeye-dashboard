import React, { useState } from "react";
import "./Settings.css";
import { FaBell, FaVideo, FaMapMarkedAlt, FaExclamationTriangle } from "react-icons/fa";

function Settings() {
  // State for toggles and dropdowns
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(false);
  const [severity, setSeverity] = useState("All");
  const [frameRate, setFrameRate] = useState("30fps");
  const [resolution, setResolution] = useState("1080p");
  const [refresh, setRefresh] = useState("10s");
  const [mapEnabled, setMapEnabled] = useState(true);
  const [geoZone, setGeoZone] = useState("");

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-container">
      <h1 className="settings-title">⚙️ Settings</h1>
      <div className="settings-grid">
        {/* Alert Configuration */}
        <div className="settings-card">
          <h2><FaBell className="icon" /> Alert Configuration</h2>
          <div className="setting-item">
            <label>Sound</label>
            <input type="checkbox" checked={sound} onChange={() => setSound(!sound)} />
          </div>
          <div className="setting-item">
            <label>Vibration</label>
            <input type="checkbox" checked={vibration} onChange={() => setVibration(!vibration)} />
          </div>
          <div className="setting-item">
            <label>Severity Threshold</label>
            <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option>All</option>
              <option>Only Red Alerts</option>
            </select>
          </div>
        </div>

        {/* Camera Settings */}
        <div className="settings-card">
          <h2><FaVideo className="icon" /> Camera Settings</h2>
          <div className="setting-item">
            <label>Frame Rate</label>
            <select value={frameRate} onChange={(e) => setFrameRate(e.target.value)}>
              <option>15fps</option>
              <option>30fps</option>
              <option>60fps</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Resolution</label>
            <select value={resolution} onChange={(e) => setResolution(e.target.value)}>
              <option>720p</option>
              <option>1080p</option>
              <option>4K</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Refresh Interval</label>
            <select value={refresh} onChange={(e) => setRefresh(e.target.value)}>
              <option>5s</option>
              <option>10s</option>
              <option>30s</option>
            </select>
          </div>
        </div>

        {/* Map & Location */}
        <div className="settings-card">
          <h2><FaMapMarkedAlt className="icon" /> Map & Location</h2>
          <div className="setting-item">
            <label>Enable Map View</label>
            <input type="checkbox" checked={mapEnabled} onChange={() => setMapEnabled(!mapEnabled)} />
          </div>
          <div className="setting-item">
            <label>Geofencing Zones</label>
            <input
              type="text"
              placeholder="Enter zone name"
              value={geoZone}
              onChange={(e) => setGeoZone(e.target.value)}
            />
          </div>
        </div>

        {/* Global Alert Badge */}
        <div className="settings-card">
          <h2><FaExclamationTriangle className="icon alert" /> Global Alert Badge</h2>
          <p>Shows alert notifications across all pages.</p>
          <div className="alert-badge">🔔 3 Active Alerts</div>
        </div>
      </div>

      <button className="save-btn" onClick={handleSave}>Save Settings</button>
    </div>
  );
}

export default Settings;
