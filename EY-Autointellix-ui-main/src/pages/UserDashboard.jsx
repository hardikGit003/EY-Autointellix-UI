import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vehicleData } from '../data/vehicleData';
import './UserDashboard.css';

export default function UserDashboard() {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState('vehicles');
  const [selectedVehicle, setSelectedVehicle] = useState(vehicleData[0]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleBookService = (serviceType = '') => {
    navigate('/schedule-service', { state: { serviceType } });
  };

  return (
    <div className="user-dashboard">
      {/* User Navbar */}
      <nav className="user-navbar">
        <div className="navbar-logo">
          <h2>AutoIntelliX</h2>
          <p>Your Vehicle Care Partner</p>
        </div>
        <div className="navbar-tabs">
          <button 
            className={`nav-tab ${currentTab === 'vehicles' ? 'active' : ''}`}
            onClick={() => setCurrentTab('vehicles')}
          >
            My Vehicles
          </button>
          <button 
            className={`nav-tab ${currentTab === 'health' ? 'active' : ''}`}
            onClick={() => setCurrentTab('health')}
          >
            Vehicle Health
          </button>
          <button 
            className={`nav-tab ${currentTab === 'services' ? 'active' : ''}`}
            onClick={() => setCurrentTab('services')}
          >
            Services
          </button>
          <button 
            className={`nav-tab ${currentTab === 'alerts' ? 'active' : ''}`}
            onClick={() => setCurrentTab('alerts')}
          >
            Alerts
          </button>
          <button 
            className={`nav-tab ${currentTab === 'history' ? 'active' : ''}`}
            onClick={() => setCurrentTab('history')}
          >
            History
          </button>
          <button 
            className={`nav-tab ${currentTab === 'profile' ? 'active' : ''}`}
            onClick={() => setCurrentTab('profile')}
          >
            👤 Profile
          </button>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* Main Content */}
      <div className="user-content">
        
        {/* MY VEHICLES TAB */}
        {currentTab === 'vehicles' && (
          <section className="tab-content">
            <h1>My Vehicle</h1>
            <div className="vehicles-list">
              <div className="vehicle-card selected">
                <div className="vehicle-header">
                  <h3>{selectedVehicle.id}</h3>
                  <span className={`health-badge health-${selectedVehicle.health.toLowerCase()}`}>
                    {selectedVehicle.health}
                  </span>
                </div>
                <p className="model">{selectedVehicle.model}</p>
                <p className="info">Mileage: {selectedVehicle.mileage.toLocaleString()} km</p>
                <p className="info">Year: {selectedVehicle.year}</p>
                <p className="info">Owner: {selectedVehicle.owner}</p>
                <div className="risk-indicator">
                  <span>Risk Score: {selectedVehicle.riskScore}/100</span>
                  <div className="risk-bar">
                    <div className="risk-fill" style={{width: `${selectedVehicle.riskScore}%`}}></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* VEHICLE HEALTH TAB */}
        {currentTab === 'health' && selectedVehicle && (
          <section className="tab-content">
            <h1>{selectedVehicle.id} - Vehicle Health Report</h1>
            
            <div className="health-overview">
              <div className="health-card primary">
                <h3>Overall Health</h3>
                <p className="status-large">{selectedVehicle.health}</p>
                <p className="risk">Risk Score: {selectedVehicle.riskScore}/100</p>
              </div>

              <div className="health-card">
                <h3>Last Service</h3>
                <p className="date">{new Date(selectedVehicle.lastService).toLocaleDateString()}</p>
                <p className="label">Mileage: {selectedVehicle.mileage} km</p>
              </div>

              <div className="health-card">
                <h3>Next Service Due</h3>
                <p className="date">{new Date(selectedVehicle.nextServiceDue).toLocaleDateString()}</p>
                <p className="label">Recommended</p>
              </div>

              <div className="health-card">
                <h3>Model Year</h3>
                <p className="date">{selectedVehicle.year}</p>
                <p className="label">{selectedVehicle.model}</p>
              </div>
            </div>

            <div className="sensor-data">
              <h2>Real-Time Sensor Data</h2>
              <div className="sensor-grid">
                <div className={`sensor-card ${selectedVehicle.sensors.engineTemp > 95 ? 'warning' : ''}`}>
                  <span className="sensor-label">Engine Temperature</span>
                  <strong className="sensor-value">{selectedVehicle.sensors.engineTemp}C</strong>
                  <span className="sensor-range">Normal: 80-95C</span>
                </div>
                <div className={`sensor-card ${selectedVehicle.sensors.rpm > 3000 ? 'warning' : ''}`}>
                  <span className="sensor-label">Engine RPM</span>
                  <strong className="sensor-value">{selectedVehicle.sensors.rpm}</strong>
                  <span className="sensor-range">Normal: 1500-3000</span>
                </div>
                <div className={`sensor-card ${selectedVehicle.sensors.brakePressure < 85 ? 'warning' : ''}`}>
                  <span className="sensor-label">Brake Pressure</span>
                  <strong className="sensor-value">{selectedVehicle.sensors.brakePressure} PSI</strong>
                  <span className="sensor-range">Normal: 85-100 PSI</span>
                </div>
                <div className={`sensor-card ${selectedVehicle.sensors.oilLevel < 75 ? 'warning' : ''}`}>
                  <span className="sensor-label">Oil Level</span>
                  <strong className="sensor-value">{selectedVehicle.sensors.oilLevel}%</strong>
                  <span className="sensor-range">Normal: 75-100%</span>
                </div>
                <div className={`sensor-card ${selectedVehicle.sensors.batteryVoltage < 12.0 ? 'warning' : ''}`}>
                  <span className="sensor-label">Battery Voltage</span>
                  <strong className="sensor-value">{selectedVehicle.sensors.batteryVoltage}V</strong>
                  <span className="sensor-range">Normal: 12.5-13.5V</span>
                </div>
              </div>
            </div>

            {selectedVehicle.predictedIssues.length > 0 && (
              <div className="predicted-issues">
                <h2>Predicted Issues</h2>
                <div className="issues-container">
                  {selectedVehicle.predictedIssues.map((issue, idx) => (
                    <div key={idx} className={`issue-card severity-${issue.severity.toLowerCase()}`}>
                      <h4>{issue.component}</h4>
                      <p><strong>Severity:</strong> {issue.severity}</p>
                      <p><strong>Probability:</strong> {issue.probability}%</p>
                      <p><strong>Expected Time:</strong> {issue.eta}</p>
                      <button className="btn-schedule-service" onClick={() => handleBookService(issue.component)}>Schedule Service</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* SERVICES TAB */}
        {currentTab === 'services' && selectedVehicle && (
          <section className="tab-content">
            <h1>{selectedVehicle.id} - Service Management</h1>
            
            <div className="service-status">
              <div className="status-box">
                <h3>Service Status</h3>
                <p className="status-text">Your vehicle is due for service</p>
                <button className="btn-book-service" onClick={() => handleBookService()}>Book Service Now</button>
              </div>

              <div className="status-box">
                <h3>Recommended Services</h3>
                {selectedVehicle.predictedIssues.length > 0 ? (
                  <ul>
                    {selectedVehicle.predictedIssues.map((issue, idx) => (
                      <li key={idx}>{issue.component} - {issue.severity}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No urgent services needed</p>
                )}
              </div>
            </div>

            <div className="service-history">
              <h2>Service History</h2>
              {selectedVehicle.maintenanceHistory.map((record, idx) => (
                <div key={idx} className="service-record">
                  <div className="record-date">
                    {new Date(record.date).toLocaleDateString()}
                  </div>
                  <div className="record-details">
                    <p className="service-name">{record.service}</p>
                    <p className="service-cost">Cost: ₹{record.cost.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ALERTS TAB */}
        {currentTab === 'alerts' && selectedVehicle && (
          <section className="tab-content">
            <h1>{selectedVehicle.id} - Alerts & Notifications</h1>
            
            {selectedVehicle.predictedIssues.length > 0 ? (
              <div className="alerts-list">
                {selectedVehicle.predictedIssues.map((issue, idx) => (
                  <div key={idx} className={`alert-notification severity-${issue.severity.toLowerCase()}`}>
                    <div className="alert-icon"></div>
                    <div className="alert-content">
                      <h3>{issue.component}</h3>
                      <p>{issue.severity} severity issue detected with {issue.probability}% probability</p>
                      <p className="eta">Expected within: {issue.eta}</p>
                    </div>
                    <button className="btn-dismiss">Dismiss</button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-alerts">
                <p> No active alerts</p>
                <p className="subtext">Your vehicle is in good condition</p>
              </div>
            )}
          </section>
        )}

        {/* HISTORY TAB */}
        {currentTab === 'history' && selectedVehicle && (
          <section className="tab-content">
            <h1>{selectedVehicle.id} - Complete History</h1>
            
            <div className="history-section">
              <h2>Maintenance Records</h2>
              <div className="timeline">
                {selectedVehicle.maintenanceHistory.map((record, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-date">{new Date(record.date).toLocaleDateString()}</div>
                    <div className="timeline-content">
                      <h4>{record.service}</h4>
                      <p>Cost: ₹{record.cost.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PROFILE TAB */}
        {currentTab === 'profile' && selectedVehicle && (
          <section className="tab-content profile-page">
            <div className="profile-main-header">
              <div>
                <h1>Vehicle Profile</h1>
                <p className="profile-subtitle">{selectedVehicle.id} • {selectedVehicle.model}</p>
              </div>
            </div>

            <div className="profile-layout">
              {/* Left Column - Owner & Vehicle Info */}
              <div className="profile-left">
                {/* Owner Information */}
                <div className="profile-section">
                  <h2 className="section-title">Owner Information</h2>
                  <div className="info-card">
                    <div className="info-item">
                      <span className="info-label">Name:</span>
                      <span className="info-value">{selectedVehicle.owner}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Phone:</span>
                      <span className="info-value">{selectedVehicle.phone}</span>
                    </div>
                  </div>
                  <button className="btn-edit">Edit Owner Info</button>
                </div>

                {/* Vehicle Information */}
                <div className="profile-section">
                  <h2 className="section-title">Vehicle Information</h2>
                  <div className="info-card">
                    <div className="info-item">
                      <span className="info-label">Vehicle ID:</span>
                      <span className="info-value">{selectedVehicle.id}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Model:</span>
                      <span className="info-value">{selectedVehicle.model}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Year:</span>
                      <span className="info-value">{selectedVehicle.year}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">VIN Number:</span>
                      <span className="info-value vin">{selectedVehicle.vin}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Mileage:</span>
                      <span className="info-value">{selectedVehicle.mileage.toLocaleString()} km</span>
                    </div>
                  </div>
                  <button className="btn-edit">Edit Vehicle Info</button>
                </div>
              </div>

              {/* Right Column - Preferences & Settings */}
              <div className="profile-right">
                {/* Notification Preferences */}
                <div className="profile-section">
                  <h2 className="section-title">Notification Preferences</h2>
                  <div className="preferences-card">
                    <label className="preference-item">
                      <input type="checkbox" defaultChecked />
                      <div className="preference-content">
                        <span className="preference-title">Email Notifications</span>
                        <span className="preference-desc">Receive alerts via email</span>
                      </div>
                    </label>
                    <label className="preference-item">
                      <input type="checkbox" defaultChecked />
                      <div className="preference-content">
                        <span className="preference-title">SMS Reminders</span>
                        <span className="preference-desc">Get service reminders via SMS</span>
                      </div>
                    </label>
                    <label className="preference-item">
                      <input type="checkbox" />
                      <div className="preference-content">
                        <span className="preference-title">Voice Calls</span>
                        <span className="preference-desc">Automated voice notifications</span>
                      </div>
                    </label>
                  </div>
                  <button className="btn-save">Save Preferences</button>
                </div>

                {/* Account Settings */}
                <div className="profile-section">
                  <h2 className="section-title">Account Settings</h2>
                  <div className="settings-card">
                    <button className="btn-secondary">Change Password</button>
                    <button className="btn-secondary btn-danger">Delete Account</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
