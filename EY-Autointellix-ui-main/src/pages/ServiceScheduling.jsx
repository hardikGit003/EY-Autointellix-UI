import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ServiceScheduling.css';

export default function ServiceScheduling() {
  const navigate = useNavigate();
  const location = useLocation();
  const [bookingForm, setBookingForm] = useState({
    serviceType: location.state?.serviceType || '',
    date: '',
    time: '',
    description: '',
    preferredCenter: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (bookingForm.serviceType && bookingForm.date && bookingForm.time) {
      setSubmitted(true);
      setTimeout(() => {
        navigate('/user-dashboard');
      }, 2000);
    }
  };

  const handleBack = () => {
    navigate('/user-dashboard');
  };

  return (
    <div className="service-scheduling-page">
      <div className="scheduling-container">
        <div className="scheduling-header">
          <button className="back-btn" onClick={handleBack}>← Back</button>
          <h1>Schedule a Service</h1>
          <div style={{width: '40px'}}></div>
        </div>

        {!submitted ? (
          <form className="scheduling-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2>Service Details</h2>
              
              <div className="form-group">
                <label htmlFor="serviceType">Service Type *</label>
                <select 
                  id="serviceType"
                  name="serviceType" 
                  value={bookingForm.serviceType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Service Type</option>
                  <option value="Oil Change">Oil Change</option>
                  <option value="Brake Service">Brake Service</option>
                  <option value="Tire Rotation">Tire Rotation</option>
                  <option value="Battery Check">Battery Check</option>
                  <option value="Engine Inspection">Engine Inspection</option>
                  <option value="AC Service">AC Service</option>
                  <option value="Full Service">Full Service</option>
                  <option value="Cooling System">Cooling System</option>
                  <option value="Brake Pads">Brake Pads</option>
                  <option value="Engine Bearing">Engine Bearing</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input 
                    id="date"
                    type="date" 
                    name="date" 
                    value={bookingForm.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Time *</label>
                  <input 
                    id="time"
                    type="time" 
                    name="time" 
                    value={bookingForm.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Additional Information</h2>
              
              <div className="form-group">
                <label htmlFor="preferredCenter">Preferred Service Center</label>
                <input 
                  id="preferredCenter"
                  type="text" 
                  name="preferredCenter" 
                  placeholder="e.g., Central Workshop, Downtown Service Center"
                  value={bookingForm.preferredCenter}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Additional Notes</label>
                <textarea 
                  id="description"
                  name="description" 
                  placeholder="Any specific issues or requirements..."
                  value={bookingForm.description}
                  onChange={handleChange}
                  rows="5"
                ></textarea>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={handleBack}>Cancel</button>
              <button type="submit" className="btn-submit">Schedule Service</button>
            </div>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Service Scheduled Successfully!</h2>
            <p>Your service has been scheduled. You will be redirected shortly...</p>
          </div>
        )}
      </div>
    </div>
  );
}
