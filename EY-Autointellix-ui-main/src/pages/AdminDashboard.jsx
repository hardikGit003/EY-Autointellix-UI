import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vehicleData, serviceInsights, rcaCapaRecords, uebaAlerts, manufacturingQualityMetrics } from '../data/vehicleData';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState('overview');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const criticalVehicles = vehicleData.filter(v => v.health === 'Critical' || v.health === 'Warning');
  const healthyVehicles = vehicleData.filter(v => v.health === 'Healthy');

  return (
    <div className="admin-dashboard">
      {/* Navigation Bar */}
      <nav className="admin-navbar">
        <div className="navbar-logo">
          <h2>AutoIntelliX Master Agent</h2>
          <p>Predictive Maintenance Control Center</p>
        </div>
        <div className="navbar-tabs">
          <button 
            className={`nav-tab ${currentTab === 'overview' ? 'active' : ''}`}
            onClick={() => setCurrentTab('overview')}
          >
             Overview
          </button>
          <button 
            className={`nav-tab ${currentTab === 'vehicles' ? 'active' : ''}`}
            onClick={() => setCurrentTab('vehicles')}
          >
             Fleet Monitor
          </button>
          <button 
            className={`nav-tab ${currentTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setCurrentTab('analytics')}
          >
             Predictive Analytics
          </button>
          <button 
            className={`nav-tab ${currentTab === 'scheduling' ? 'active' : ''}`}
            onClick={() => setCurrentTab('scheduling')}
          >
             Scheduling
          </button>
          <button 
            className={`nav-tab ${currentTab === 'rcacapa' ? 'active' : ''}`}
            onClick={() => setCurrentTab('rcacapa')}
          >
             RCA/CAPA
          </button>
          <button 
            className={`nav-tab ${currentTab === 'ueba' ? 'active' : ''}`}
            onClick={() => setCurrentTab('ueba')}
          >
             UEBA
          </button>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </nav>

      {/* Main Content */}
      <div className="admin-content">
        
        {/* OVERVIEW TAB */}
        {currentTab === 'overview' && (
          <section className="tab-content">
            <h1>Master Agent Overview</h1>
            
            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">Total Vehicles</div>
                <div className="kpi-value">{serviceInsights.totalVehicles}</div>
                <div className="kpi-trend">12 new this month</div>
              </div>
              <div className="kpi-card critical">
                <div className="kpi-label">Critical Alerts</div>
                <div className="kpi-value">{serviceInsights.criticalAlerts}</div>
                <div className="kpi-trend">Needs attention</div>
              </div>
              <div className="kpi-card warning">
                <div className="kpi-label">Active Issues</div>
                <div className="kpi-value">{serviceInsights.activeIssues}</div>
                <div className="kpi-trend">→ Monitoring</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Scheduled Appointments</div>
                <div className="kpi-value">{serviceInsights.scheduledAppointments}</div>
                <div className="kpi-trend">This month</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Avg Resolution Time</div>
                <div className="kpi-value">{serviceInsights.avgResolutionTime}</div>
                <div className="kpi-trend">Target: 2 days</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Customer Satisfaction</div>
                <div className="kpi-value">{serviceInsights.customerSatisfaction}★</div>
                <div className="kpi-trend">↑ From 4.2 last month</div>
              </div>
            </div>

            <div className="agent-status-grid">
              <div className="agent-card">
                <h3>Data Analysis Agent</h3>
                <p className="status-badge status-active">Active</p>
                <p>Analyzing 245 vehicle telematics streams</p>
                <p className="metric">Real-time: 98.5% uptime</p>
              </div>
              <div className="agent-card">
                <h3>Diagnosis Agent</h3>
                <p className="status-badge status-active">Active</p>
                <p>Predicting 34 potential failures</p>
                <p className="metric">Accuracy: 94.2%</p>
              </div>
              <div className="agent-card">
                <h3>Customer Engagement Agent</h3>
                <p className="status-badge status-active">Active</p>
                <p>Engaged with 28 customers today</p>
                <p className="metric">Conversion: 78.5%</p>
              </div>
              <div className="agent-card">
                <h3>Scheduling Agent</h3>
                <p className="status-badge status-active">Active</p>
                <p>Managed 18 appointment bookings</p>
                <p className="metric">Success Rate: 92%</p>
              </div>
              <div className="agent-card">
                <h3>Feedback Agent</h3>
                <p className="status-badge status-active">Active</p>
                <p>Collected 24 post-service reviews</p>
                <p className="metric">Response: 96%</p>
              </div>
              <div className="agent-card">
                <h3>Manufacturing Insights</h3>
                <p className="status-badge status-active">Active</p>
                <p>Generated 5 RCA/CAPA recommendations</p>
                <p className="metric">Implementation: 60%</p>
              </div>
            </div>
          </section>
        )}

        {/* FLEET MONITORING TAB */}
        {currentTab === 'vehicles' && (
          <section className="tab-content">
            <h1>Fleet Vehicle Monitoring</h1>
            
            <div className="vehicle-status-summary">
              <div className="status-item critical">
                <span className="status-count">{vehicleData.filter(v => v.health === 'Critical').length}</span>
                <span className="status-label">Critical</span>
              </div>
              <div className="status-item warning">
                <span className="status-count">{vehicleData.filter(v => v.health === 'Warning').length}</span>
                <span className="status-label">Warning</span>
              </div>
              <div className="status-item healthy">
                <span className="status-count">{vehicleData.filter(v => v.health === 'Healthy').length}</span>
                <span className="status-label">Healthy</span>
              </div>
            </div>

            <div className="vehicles-table-container">
              <table className="vehicles-table">
                <thead>
                  <tr>
                    <th>Vehicle ID</th>
                    <th>Owner</th>
                    <th>Model</th>
                    <th>Mileage</th>
                    <th>Health</th>
                    <th>Risk Score</th>
                    <th>Issues</th>
                    <th>Last Service</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleData.map(vehicle => (
                    <tr key={vehicle.id} className={`health-${vehicle.health.toLowerCase()}`}>
                      <td><strong>{vehicle.id}</strong></td>
                      <td>{vehicle.owner}</td>
                      <td>{vehicle.model}</td>
                      <td>{vehicle.mileage.toLocaleString()} km</td>
                      <td>
                        <span className={`health-badge health-${vehicle.health.toLowerCase()}`}>
                          {vehicle.health}
                        </span>
                      </td>
                      <td>
                        <div className="risk-score">
                          <div className="risk-bar" style={{width: `${vehicle.riskScore}%`}}></div>
                          <span>{vehicle.riskScore}/100</span>
                        </div>
                      </td>
                      <td>
                        {vehicle.predictedIssues.length > 0 ? (
                          <span className="issue-count">{vehicle.predictedIssues.length} issues</span>
                        ) : (
                          <span className="issue-count none">None</span>
                        )}
                      </td>
                      <td>{new Date(vehicle.lastService).toLocaleDateString()}</td>
                      <td>
                        <button 
                          className="btn-view"
                          onClick={() => setSelectedVehicle(vehicle)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedVehicle && (
              <div className="vehicle-detail-modal">
                <div className="modal-content">
                  <button className="close-btn" onClick={() => setSelectedVehicle(null)}>✕</button>
                  <h2>{selectedVehicle.id} - {selectedVehicle.owner}</h2>
                  
                  <div className="detail-grid">
                    <div className="detail-section">
                      <h3>Vehicle Information</h3>
                      <p><strong>Model:</strong> {selectedVehicle.model}</p>
                      <p><strong>Year:</strong> {selectedVehicle.year}</p>
                      <p><strong>VIN:</strong> {selectedVehicle.vin}</p>
                      <p><strong>Mileage:</strong> {selectedVehicle.mileage} km</p>
                      <p><strong>Owner Phone:</strong> {selectedVehicle.phone}</p>
                    </div>

                    <div className="detail-section">
                      <h3>Real-time Sensor Data</h3>
                      <div className="sensor-grid">
                        <div className="sensor">
                          <span>Engine Temp</span>
                          <strong>{selectedVehicle.sensors.engineTemp}°C</strong>
                        </div>
                        <div className="sensor">
                          <span>RPM</span>
                          <strong>{selectedVehicle.sensors.rpm}</strong>
                        </div>
                        <div className="sensor">
                          <span>Brake Press.</span>
                          <strong>{selectedVehicle.sensors.brakePressure} PSI</strong>
                        </div>
                        <div className="sensor">
                          <span>Oil Level</span>
                          <strong>{selectedVehicle.sensors.oilLevel}%</strong>
                        </div>
                        <div className="sensor">
                          <span>Battery</span>
                          <strong>{selectedVehicle.sensors.batteryVoltage}V</strong>
                        </div>
                      </div>
                    </div>

                    {selectedVehicle.predictedIssues.length > 0 && (
                      <div className="detail-section full-width">
                        <h3>Predicted Issues</h3>
                        {selectedVehicle.predictedIssues.map((issue, idx) => (
                          <div key={idx} className={`issue-card severity-${issue.severity.toLowerCase()}`}>
                            <h4>{issue.component}</h4>
                            <p><strong>Severity:</strong> {issue.severity}</p>
                            <p><strong>Probability:</strong> {issue.probability}%</p>
                            <p><strong>ETA:</strong> {issue.eta}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="detail-section full-width">
                      <h3>Maintenance History</h3>
                      {selectedVehicle.maintenanceHistory.map((record, idx) => (
                        <div key={idx} className="history-item">
                          <span className="date">{new Date(record.date).toLocaleDateString()}</span>
                          <span className="service">{record.service}</span>
                          <span className="cost">₹{record.cost.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="modal-actions">
                    <button className="btn-primary">Schedule Service</button>
                    <button className="btn-secondary">Send Alert</button>
                    <button className="btn-secondary">View Reports</button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* PREDICTIVE ANALYTICS TAB */}
        {currentTab === 'analytics' && (
          <section className="tab-content">
            <h1> Predictive Analytics Dashboard</h1>
            
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>Failure Prediction Model Performance</h3>
                <div className="metric-item">
                  <span>Model Accuracy</span>
                  <div className="progress-bar">
                    <div className="progress" style={{width: '94.2%'}}></div>
                  </div>
                  <span>94.2%</span>
                </div>
                <div className="metric-item">
                  <span>Precision Rate</span>
                  <div className="progress-bar">
                    <div className="progress" style={{width: '91.5%'}}></div>
                  </div>
                  <span>91.5%</span>
                </div>
                <div className="metric-item">
                  <span>Recall Rate</span>
                  <div className="progress-bar">
                    <div className="progress" style={{width: '87.8%'}}></div>
                  </div>
                  <span>87.8%</span>
                </div>
              </div>

              <div className="analytics-card">
                <h3>Service Demand Forecast</h3>
                <div className="forecast-list">
                  <div className="forecast-item">
                    <span>Next 7 Days</span>
                    <strong>12</strong> appointments expected
                  </div>
                  <div className="forecast-item">
                    <span>Next 30 Days</span>
                    <strong>45</strong> appointments expected
                  </div>
                  <div className="forecast-item">
                    <span>Peak Hours</span>
                    <strong>10 AM - 12 PM</strong> highest demand
                  </div>
                </div>
              </div>

              <div className="analytics-card">
                <h3>Predicted Failure Components</h3>
                <div className="failure-list">
                  <div className="failure-item critical">
                    <span>Transmission System</span>
                    <strong>3 vehicles</strong>
                  </div>
                  <div className="failure-item warning">
                    <span>Cooling System</span>
                    <strong>8 vehicles</strong>
                  </div>
                  <div className="failure-item warning">
                    <span>Brake System</span>
                    <strong>6 vehicles</strong>
                  </div>
                  <div className="failure-item">
                    <span>Electrical System</span>
                    <strong>4 vehicles</strong>
                  </div>
                </div>
              </div>

              <div className="analytics-card">
                <h3>Data Processing Performance</h3>
                <div className="metric-item">
                  <span>Telematics Streams Analyzed</span>
                  <strong>245/245 vehicles (100%)</strong>
                </div>
                <div className="metric-item">
                  <span>Average Response Time</span>
                  <strong>234 ms</strong>
                </div>
                <div className="metric-item">
                  <span>Data Processing Accuracy</span>
                  <strong>99.8%</strong>
                </div>
                <div className="metric-item">
                  <span>Last Update</span>
                  <strong>2 minutes ago</strong>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SERVICE SCHEDULING TAB */}
        {currentTab === 'scheduling' && (
          <section className="tab-content">
            <h1>Autonomous Service Scheduling</h1>
            
            <div className="scheduling-grid">
              <div className="scheduling-card">
                <h3>Today's Appointments</h3>
                <div className="appointment-list">
                  <div className="appointment">
                    <span className="time">10:30 AM</span>
                    <span className="vehicle">HX-001</span>
                    <span className="customer">Rajesh Kumar</span>
                    <span className="service">Engine Cooling Check</span>
                    <span className="status confirmed">Confirmed</span>
                  </div>
                  <div className="appointment">
                    <span className="time">02:00 PM</span>
                    <span className="vehicle">MM-002</span>
                    <span className="customer">Neha Desai</span>
                    <span className="service">Suspension Alignment</span>
                    <span className="status pending">Pending</span>
                  </div>
                </div>
              </div>

              <div className="scheduling-card">
                <h3>Pending Confirmations</h3>
                <div className="pending-list">
                  <div className="pending-item critical">
                    <h4>MM-001</h4>
                    <p>Priya Sharma - Transmission Issue</p>
                    <p className="note">Urgent - Requires immediate scheduling</p>
                    <button className="btn-schedule">Schedule Now</button>
                  </div>
                </div>
              </div>

              <div className="scheduling-card">
                <h3>Service Center Capacity</h3>
                <div className="capacity-info">
                  <div className="capacity-item">
                    <span>Monday</span>
                    <div className="capacity-bar">
                      <div className="used" style={{width: '75%'}}></div>
                    </div>
                    <span>15/20 slots</span>
                  </div>
                  <div className="capacity-item">
                    <span>Tuesday</span>
                    <div className="capacity-bar">
                      <div className="used" style={{width: '45%'}}></div>
                    </div>
                    <span>9/20 slots</span>
                  </div>
                  <div className="capacity-item">
                    <span>Wednesday</span>
                    <div className="capacity-bar">
                      <div className="used" style={{width: '60%'}}></div>
                    </div>
                    <span>12/20 slots</span>
                  </div>
                </div>
              </div>

              <div className="scheduling-card">
                <h3>Scheduling Agent Insights</h3>
                <div className="insights-list">
                  <div className="insight">
                    <span>Total Bookings Today</span>
                    <strong>8</strong>
                  </div>
                  <div className="insight">
                    <span>Confirmed Rate</span>
                    <strong>87.5%</strong>
                  </div>
                  <div className="insight">
                    <span>Average Lead Time</span>
                    <strong>3.2 days</strong>
                  </div>
                  <div className="insight">
                    <span>No-show Rate</span>
                    <strong>2.1%</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* RCA/CAPA TAB */}
        {currentTab === 'rcacapa' && (
          <section className="tab-content">
            <h1>🔧 RCA/CAPA - Manufacturing Quality Insights</h1>
            
            <div className="quality-metrics">
              <div className="metric-card">
                <span className="label">Overall Defect Rate</span>
                <strong>{manufacturingQualityMetrics.overallDefectRate}%</strong>
                <p className="trend">↓ Improved from 3.8% last month</p>
              </div>
              <div className="metric-card">
                <span className="label">Defects Per Vehicle</span>
                <strong>{manufacturingQualityMetrics.defectsPerVehicle}</strong>
                <p className="trend">Target: 1.5 or below</p>
              </div>
              <div className="metric-card">
                <span className="label">Recall Risk</span>
                <strong>{manufacturingQualityMetrics.recallRisk}</strong>
                <p className="trend">✓ Managed</p>
              </div>
            </div>

            <div className="rcacapa-records">
              <h3>Top Components with Defects</h3>
              {manufacturingQualityMetrics.topDefects.map((defect, idx) => (
                <div key={idx} className="defect-item">
                  <div className="defect-header">
                    <span className="component">{defect.component}</span>
                    <span className="count">Count: {defect.count}</span>
                    <span className="trend">{defect.trend}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="rcacapa-records">
              <h3>RCA/CAPA Records</h3>
              {rcaCapaRecords.map((record, idx) => (
                <div key={idx} className={`capa-record status-${record.status.toLowerCase().replace(' ', '-')}`}>
                  <h4>{record.component}</h4>
                  <div className="record-details">
                    <p><strong>Defect Rate:</strong> {record.defectRate}%</p>
                    <p><strong>Affected Batches:</strong> {record.affectedBatches.join(', ')}</p>
                    <p><strong>Root Cause:</strong> {record.rootCause}</p>
                    <p><strong>Recommendation:</strong> {record.recommendation}</p>
                    <p><strong>Status:</strong> <span className={`badge-status ${record.status.toLowerCase().replace(' ', '-')}`}>{record.status}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* UEBA MONITORING TAB */}
        {currentTab === 'ueba' && (
          <section className="tab-content">
            <h1>UEBA - Agent Security Monitoring</h1>
            
            <div className="ueba-summary">
              <div className="ueba-metric">
                <span>Anomalies Detected (24h)</span>
                <strong>3</strong>
              </div>
              <div className="ueba-metric critical">
                <span>Critical Events</span>
                <strong>0</strong>
              </div>
              <div className="ueba-metric">
                <span>Blocked Actions</span>
                <strong>1</strong>
              </div>
              <div className="ueba-metric">
                <span>Agent Compliance</span>
                <strong>99.8%</strong>
              </div>
            </div>

            <div className="ueba-alerts-container">
              <h3>Recent UEBA Alerts</h3>
              {uebaAlerts.map((alert, idx) => (
                <div key={idx} className={`ueba-alert severity-${alert.severity.toLowerCase()}`}>
                  <div className="alert-header">
                    <span className="timestamp">{alert.timestamp}</span>
                    <span className={`severity ${alert.severity.toLowerCase()}`}>{alert.severity}</span>
                  </div>
                  <div className="alert-body">
                    <p><strong>Agent:</strong> {alert.agent}</p>
                    <p><strong>Anomaly:</strong> {alert.anomaly}</p>
                    <p><strong>Action:</strong> {alert.action}</p>
                    <p><strong>Status:</strong> <span className={`status ${alert.status.toLowerCase()}`}>{alert.status}</span></p>
                  </div>
                </div>
              ))}
            </div>

            <div className="agent-behavior-baseline">
              <h3>Agent Behavior Baselines</h3>
              <div className="baseline-grid">
                <div className="baseline-card">
                  <h4>Data Analysis Agent</h4>
                  <p><strong>Normal API Calls/hour:</strong> 1,200-1,500</p>
                  <p><strong>Data Processing Time:</strong> 200-300ms</p>
                  <p><strong>Accessed APIs:</strong> Telematics, Maintenance DB</p>
                </div>
                <div className="baseline-card">
                  <h4>Scheduling Agent</h4>
                  <p><strong>API Calls/hour:</strong> 80-120</p>
                  <p><strong>Booking Requests/day:</strong> 15-25</p>
                  <p><strong>Accessed APIs:</strong> Service Center, Customer DB</p>
                </div>
                <div className="baseline-card">
                  <h4>Customer Engagement Agent</h4>
                  <p><strong>Messages/hour:</strong> 200-350</p>
                  <p><strong>Active Hours:</strong> 8 AM - 8 PM</p>
                  <p><strong>Accessed APIs:</strong> Customer DB, Communication</p>
                </div>
                <div className="baseline-card">
                  <h4>Manufacturing Insights Agent</h4>
                  <p><strong>Report Generation/day:</strong> 5-8</p>
                  <p><strong>Data Access:</strong> RCA/CAPA, Quality Metrics</p>
                  <p><strong>Update Frequency:</strong> Daily at 9 AM</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
