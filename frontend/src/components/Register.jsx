import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Register = ({ onClose, onSwitchToLogin }) => {
  const { register, error: authError, clearError } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dateOfBirth: '',
    agreeToTerms: false,
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: '',
    color: '#ccc'
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });

    // Password strength checker
    if (name === 'password') {
      checkPasswordStrength(value);
    }
  };

  const checkPasswordStrength = (password) => {
    let score = 0;
    let feedback = '';
    let color = '#ccc';

    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 0:
      case 1:
        feedback = 'Very Weak';
        color = '#ff4444';
        break;
      case 2:
        feedback = 'Weak';
        color = '#ff8800';
        break;
      case 3:
        feedback = 'Fair';
        color = '#ffaa00';
        break;
      case 4:
        feedback = 'Good';
        color = '#00aa00';
        break;
      case 5:
        feedback = 'Strong';
        color = '#008800';
        break;
      default:
        feedback = '';
        color = '#ccc';
    }

    setPasswordStrength({ score, feedback, color });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (passwordStrength.score < 3) {
      alert('Please choose a stronger password');
      return;
    }

    setLoading(true);
    clearError();

    try {
      const { confirmPassword, agreeToTerms, ...registerData } = formData;
      await register(registerData);
      onClose();
      alert('Registration successful! Please log in.');
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-modal">
      <div className="auth-modal__content">
        <div className="auth-modal__header">
          <div className="auth-modal__header-content">
            <i className="fa-solid fa-user-plus auth-modal__header-icon"></i>
            <h2>Create Account</h2>
            <p className="auth-modal__header-subtitle">Join our car rental community</p>
          </div>
          <button onClick={onClose} className="auth-modal__close">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {authError && (
          <div className="auth-modal__error">
            <i className="fa-solid fa-exclamation-triangle"></i>
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-modal__form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">
                <i className="fa-solid fa-user"></i>
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="Enter your first name"
                autoComplete="given-name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">
                <i className="fa-solid fa-user"></i>
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder="Enter your last name"
                autoComplete="family-name"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">
              <i className="fa-solid fa-envelope"></i>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
              autoComplete="email"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">
                <i className="fa-solid fa-phone"></i>
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
                autoComplete="tel"
              />
            </div>

            <div className="form-group">
              <label htmlFor="dateOfBirth">
                <i className="fa-solid fa-calendar"></i>
                Date of Birth
              </label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <i className="fa-solid fa-lock"></i>
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Create a strong password"
                autoComplete="new-password"
                minLength="8"
              />
              <i 
                className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'} password-toggle`}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>
            {formData.password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className="strength-fill" 
                    style={{ 
                      width: `${(passwordStrength.score / 5) * 100}%`,
                      backgroundColor: passwordStrength.color 
                    }}
                  ></div>
                </div>
                <span className="strength-text" style={{ color: passwordStrength.color }}>
                  {passwordStrength.feedback}
                </span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              <i className="fa-solid fa-lock"></i>
              Confirm Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Confirm your password"
                autoComplete="new-password"
                minLength="8"
              />
              <i 
                className={`fa-solid ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'} password-toggle`}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              ></i>
            </div>
            {formData.confirmPassword && (
              <div className="password-match">
                <i className={`fa-solid ${formData.password === formData.confirmPassword ? 'fa-check' : 'fa-times'}`}></i>
                <span>Passwords {formData.password === formData.confirmPassword ? 'match' : 'do not match'}</span>
              </div>
            )}
          </div>

          <div className="form-group form-group--checkbox">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
              />
              <span className="checkmark"></span>
              I agree to the <button type="button" className="terms-link">Terms of Service</button> and <button type="button" className="terms-link">Privacy Policy</button>
            </label>
          </div>

          <button 
            type="submit" 
            className="auth-modal__submit"
            disabled={loading || !formData.agreeToTerms}
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i>
                Creating Account...
              </>
            ) : (
              <>
                <i className="fa-solid fa-user-plus"></i>
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="auth-modal__divider">
          <span>or</span>
        </div>

        <div className="auth-modal__social-login">
          <button type="button" className="social-login-btn social-login-btn--google">
            <i className="fab fa-google"></i>
            Continue with Google
          </button>
          <button type="button" className="social-login-btn social-login-btn--facebook">
            <i className="fab fa-facebook-f"></i>
            Continue with Facebook
          </button>
        </div>

        <div className="auth-modal__footer">
          <p>
            Already have an account?{' '}
            <button 
              onClick={onSwitchToLogin}
              className="auth-modal__link"
            >
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register; 