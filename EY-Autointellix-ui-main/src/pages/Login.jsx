import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const [loginType, setLoginType] = useState('user');
  const [credentials, setCredentials] = useState({ id: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
    setError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!credentials.id || !credentials.password) {
      setError('Please fill in all fields');
      return;
    }

    if (loginType === 'admin') {
      if (credentials.id === 'admin' && credentials.password === 'admin') {
        localStorage.setItem('user', JSON.stringify({ type: 'admin', id: credentials.id }));
        navigate('/admin-dashboard');
      } else {
        setError('Invalid admin credentials');
      }
    } else {
      if (credentials.id === 'user' && credentials.password === 'user') {
        localStorage.setItem('user', JSON.stringify({ type: 'user', id: credentials.id }));
        navigate('/user-dashboard');
      } else {
        setError('Invalid user credentials');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome</h1>
        <p className="subtitle">Login to your account</p>

        <div className="login-type-selector">
          <button
            className={`type-btn ${loginType === 'user' ? 'active' : ''}`}
            onClick={() => {
              setLoginType('user');
              setCredentials({ id: '', password: '' });
              setError('');
            }}
          >
            👤 Login as User
          </button>
          <button
            className={`type-btn ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => {
              setLoginType('admin');
              setCredentials({ id: '', password: '' });
              setError('');
            }}
          >
            👨‍💼 Login as Admin
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="id">ID</label>
            <input
              type="text"
              id="id"
              name="id"
              value={credentials.id}
              onChange={handleChange}
              placeholder={loginType === 'admin' ? 'admin' : 'user'}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder={loginType === 'admin' ? 'admin' : 'user'}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>

        <div className="divider">OR</div>

        <p className="register-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>

        <div className="credentials-info">
          <p className="info-title">Demo Credentials:</p>
          <p className="info-text">
            <strong>User:</strong> ID: user | Password: user
          </p>
          <p className="info-text">
            <strong>Admin:</strong> ID: admin | Password: admin
          </p>
        </div>
      </div>
    </div>
  );
}
