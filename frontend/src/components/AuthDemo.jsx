import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Login from './Login';
import Register from './Register';

const AuthDemo = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [showFeatures, setShowFeatures] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const features = [
    {
      icon: 'fa-solid fa-user-shield',
      title: 'Secure Authentication',
      description: 'JWT-based authentication with secure token management'
    },
    {
      icon: 'fa-solid fa-mobile-alt',
      title: 'Responsive Design',
      description: 'Works perfectly on desktop, tablet, and mobile devices'
    },
    {
      icon: 'fa-solid fa-palette',
      title: 'Modern UI/UX',
      description: 'Beautiful animations and smooth interactions'
    },
    {
      icon: 'fa-solid fa-shield-alt',
      title: 'Password Security',
      description: 'Password visibility toggle and secure input handling'
    },
    {
      icon: 'fa-solid fa-users',
      title: 'User Management',
      description: 'Complete user profile and session management'
    },
    {
      icon: 'fa-solid fa-car',
      title: 'Booking Integration',
      description: 'Seamless car booking with authentication protection'
    }
  ];

  return (
    <div className="auth-demo">
      <div className="auth-demo__header">
        <h2>Enhanced Authentication System</h2>
        <p>Experience the improved sign-in functionality with modern design and better UX</p>
      </div>

      <div className="auth-demo__status">
        <div className={`status-indicator ${isAuthenticated ? 'authenticated' : 'guest'}`}>
          <i className={`fa-solid ${isAuthenticated ? 'fa-user-check' : 'fa-user'}`}></i>
          <span>{isAuthenticated ? 'Authenticated' : 'Guest User'}</span>
        </div>
        
        {isAuthenticated && (
          <div className="user-info">
            <p>Welcome back, <strong>{user?.firstName} {user?.lastName}</strong>!</p>
            <p>Email: {user?.email}</p>
          </div>
        )}
      </div>

      <div className="auth-demo__features">
        <button 
          className="features-toggle"
          onClick={() => setShowFeatures(!showFeatures)}
        >
          <i className="fa-solid fa-info-circle"></i>
          {showFeatures ? 'Hide' : 'Show'} Features
        </button>

        {showFeatures && (
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <i className={feature.icon}></i>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="auth-demo__actions">
        {isAuthenticated ? (
          <button className="demo-btn demo-btn--logout" onClick={logout}>
            <i className="fa-solid fa-sign-out-alt"></i>
            Sign Out
          </button>
        ) : (
          <div className="demo-actions">
            <p>Try the enhanced authentication:</p>
            <div className="demo-buttons">
              <button 
                className="demo-btn demo-btn--primary"
                onClick={() => setShowLogin(true)}
              >
                <i className="fa-solid fa-sign-in-alt"></i>
                Sign In
              </button>
              <button 
                className="demo-btn demo-btn--secondary"
                onClick={() => setShowRegister(true)}
              >
                <i className="fa-solid fa-user-plus"></i>
                Register
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Auth Modals */}
      {showLogin && (
        <Login 
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {showRegister && (
        <Register 
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </div>
  );
};

export default AuthDemo; 