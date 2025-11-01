import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "./Home.css"; // we’ll create this next

const Home = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const cameraFeeds = [
    { id: 1, img: "/images/garage.jpg", name: "Garage" },
    { id: 2, img: "/images/livingroom.jpg", name: "Living Room" },
    { id: 3, img: "/images/housefront.jpg", name: "House Front" },
    { id: 4, img: "/images/hallway.jpg", name: "Hallway" },
  ];

  const alerts = [
    { id: 1, text: "Garage Door Open", time: "10:42 AM", color: "red" },
    { id: 2, text: "Motion detected", time: "10:15 AM", color: "yellow" },
  ];

  const events = [
    { time: "10:42 AM", event: "Garage Door Open" },
    { time: "10:15 AM", event: "Motion detected" },
    { time: "9:50 AM", event: "Camera Offline" },
    { time: "9:42 AM", event: "Garage Door Open" },
  ];

  const mapMarkers = [
    { id: 1, position: [28.6139, 77.209], name: "Front Door Camera" },
    { id: 2, position: [28.6142, 77.2105], name: "Garage Camera" },
  ];

  return (
    <div className="home-container">
      <div className="section alerts">
        <h3>LIVE ALERTS</h3>
        {alerts.map((a) => (
          <div key={a.id} className="alert-item">
            <span className={`dot ${a.color}`}></span>
            <span>{a.text}</span>
            <span className="time">{a.time}</span>
          </div>
        ))}
      </div>

      <div className="section camera-feed">
        <h3>LIVE CAMERA FEED</h3>
        <div className="feed-grid">
          {cameraFeeds.map((cam) => (
            <img
              key={cam.id}
              src={cam.img}
              alt={cam.name}
              onClick={() => setSelectedImage(cam.img)}
            />
          ))}
        </div>
      </div>

      <div className="section events">
        <h3>EVENT HISTORY</h3>
        <table>
          <thead>
            <tr>
              <th>TIME</th>
              <th>EVENT</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e, i) => (
              <tr key={i}>
                <td>{e.time}</td>
                <td>{e.event}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section map">
        <h3>MAP</h3>
        <MapContainer center={[28.6139, 77.209]} zoom={13} className="map-box">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mapMarkers.map((m) => (
            <Marker key={m.id} position={m.position}>
              <Popup>{m.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {selectedImage && (
        <div className="overlay" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" className="preview-img" />
        </div>
      )}
    </div>
  );
};

export default Home;
