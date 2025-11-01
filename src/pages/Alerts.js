import React, { useState } from "react";
import "./Alerts.css";

const Alerts = () => {
  const [alerts, setAlerts] = useState([
    { id: 1, time: "10:30 AM", type: "Motion Detected", severity: "High", camera: "Gate Camera" },
    { id: 2, time: "10:32 AM", type: "Door Open", severity: "Medium", camera: "Main Entrance" },
    { id: 3, time: "10:40 AM", type: "Fire Alarm", severity: "Critical", camera: "Server Room" },
    { id: 4, time: "10:45 AM", type: "Sound Detected", severity: "Low", camera: "Warehouse" },
  ]);

  const [selectedCamera, setSelectedCamera] = useState(null);

  const handleAcknowledge = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  return (
    <div className="alerts-page">
      <div className="alerts-header">
        <h1>Live Alerts</h1>
        <div className="alert-badge">3 Active</div>
      </div>

      <div className="alerts-list">
        {alerts.map((alert) => (
          <div key={alert.id} className={`alert-card ${alert.severity.toLowerCase()}`}>
            <div className="alert-info">
              <p><strong>Time:</strong> {alert.time}</p>
              <p><strong>Type:</strong> {alert.type}</p>
              <p><strong>Severity:</strong> 
                <span className={`severity-badge ${alert.severity.toLowerCase()}`}>{alert.severity}</span>
              </p>
              <p><strong>Camera:</strong> {alert.camera}</p>
            </div>
            <div className="alert-actions">
              <button className="view-btn" onClick={() => setSelectedCamera(alert.camera)}>View Camera</button>
              <button className="ack-btn" onClick={() => handleAcknowledge(alert.id)}>Acknowledge</button>
            </div>
          </div>
        ))}
      </div>

      {selectedCamera && (
        <div className="camera-modal">
          <div className="camera-content">
            <h2>{selectedCamera} Feed</h2>
            <img
              src="https://via.placeholder.com/500x300?text=Camera+Live+Feed"
              alt="Camera Feed"
            />
            <button className="close-btn" onClick={() => setSelectedCamera(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alerts;
