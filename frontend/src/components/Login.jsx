import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login = ({ onClose, onSwitchToRegister }) => {
  const { login, error: authError, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotPasswordEmail) {
      alert('Please enter your email address');
      return;
    }

    setForgotPasswordLoading(true);
    try {
      // This would call your backend API
      // await authService.forgotPassword(forgotPasswordEmail);
      alert('Password reset link sent to your email!');
      setShowForgotPassword(false);
      setForgotPasswordEmail('');
    } catch (error) {
      alert('Failed to send reset email. Please try again.');
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearError();

    try {
      await login(formData);
      onClose();
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-modal">
      <div className="auth-modal__content">
        <div className="auth-modal__header">
          <div className="auth-modal__header-content">
            <i className="fa-solid fa-sign-in-alt auth-modal__header-icon"></i>
            <h2>Welcome Back</h2>
            <p className="auth-modal__header-subtitle">Sign in to your account</p>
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
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              <i 
                className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'} password-toggle`}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>
          </div>

          <div className="form-group form-group--checkbox">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span className="checkmark"></span>
              Remember me
            </label>
            <button 
              type="button" 
              className="forgot-password-link"
              onClick={() => setShowForgotPassword(true)}
            >
              Forgot password?
            </button>
          </div>

          <button 
            type="submit" 
            className="auth-modal__submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i>
                Signing in...
              </>
            ) : (
              <>
                <i className="fa-solid fa-sign-in-alt"></i>
                Sign In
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
            Don't have an account?{' '}
            <button 
              onClick={onSwitchToRegister}
              className="auth-modal__link"
            >
              Create one here
            </button>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="auth-modal auth-modal--forgot">
          <div className="auth-modal__content">
            <div className="auth-modal__header">
              <div className="auth-modal__header-content">
                <i className="fa-solid fa-key auth-modal__header-icon"></i>
                <h2>Reset Password</h2>
                <p className="auth-modal__header-subtitle">Enter your email to receive a reset link</p>
              </div>
              <button 
                onClick={() => setShowForgotPassword(false)} 
                className="auth-modal__close"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleForgotPassword} className="auth-modal__form">
              <div className="form-group">
                <label htmlFor="resetEmail">
                  <i className="fa-solid fa-envelope"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  id="resetEmail"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  required
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
              </div>

              <button 
                type="submit" 
                className="auth-modal__submit"
                disabled={forgotPasswordLoading}
              >
                {forgotPasswordLoading ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Reset Link
                  </>
                )}
              </button>
            </form>

            <div className="auth-modal__footer">
              <p>
                Remember your password?{' '}
                <button 
                  onClick={() => setShowForgotPassword(false)}
                  className="auth-modal__link"
                >
                  Sign in here
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login; 