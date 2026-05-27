import { useState, useEffect } from 'react';
import axios from 'axios';
import './LoginPage.css';

function LoginPage({ onLogin }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const fetchTest = async () => {
      const res = await axios.get('http://localhost:3000/test');
      console.log(res);
    };
    fetchTest();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (!isLoginMode && !formData.username)) {
      setError('Please fill in all required fields.');
      return;
    }
    setIsLoading(true);
    setError('');

    try {
      const endpoint = isLoginMode 
        ? 'http://localhost:3000/api/auth/login'
        : 'http://localhost:3000/api/auth/register';
        
      const payload = isLoginMode 
        ? { email: formData.email, password: formData.password }
        : { name: formData.username, email: formData.email, password: formData.password };
        
      const res = await axios.post(endpoint, payload);

      if (onLogin) onLogin(res.data.user);
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-root">
      {/* Animated background orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      {/* Floating quiz icons */}
      <div className="floating-icons" aria-hidden="true">
        <span className="float-icon fi-1">❓</span>
        <span className="float-icon fi-2">🧠</span>
        <span className="float-icon fi-3">⚡</span>
        <span className="float-icon fi-4">🏆</span>
        <span className="float-icon fi-5">🎯</span>
        <span className="float-icon fi-6">💡</span>
      </div>

      <main className="login-container" role="main">
        {/* Logo / Brand */}
        <div className="login-brand">
          <div className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="20" fill="url(#brandGrad)" />
              <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle"
                fontSize="20" fill="#fff" fontWeight="bold">Q</text>
              <defs>
                <linearGradient id="brandGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7c3aed" />
                  <stop offset="1" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 className="brand-name">QuizMaster</h1>
          <p className="brand-tagline">Test your knowledge. Beat the clock.</p>
        </div>

        {/* Card */}
        <div className="login-card" role="region" aria-label="Login form">
          <div className="card-header">
            <h2>{isLoginMode ? 'Welcome back' : 'Create an account'}</h2>
            <p>{isLoginMode ? 'Sign in to continue your quiz journey' : 'Sign up to start your quiz journey'}</p>
          </div>

          {error && (
            <div className="error-banner" role="alert" aria-live="polite">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form id="login-form" onSubmit={handleSubmit} noValidate>
            {/* Username field */}
            {!isLoginMode && (
              <div className="field-group">
                <label htmlFor="username-input" className="field-label">Username</label>
                <div className="field-wrapper">
                  <span className="field-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <input
                    id="username-input"
                    type="text"
                    name="username"
                    className="field-input"
                    placeholder="your_username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    aria-required={!isLoginMode}
                  />
                </div>
              </div>
            )}

            {/* Email field */}
            <div className="field-group">
              <label htmlFor="email-input" className="field-label">Email address</label>
              <div className="field-wrapper">
                <span className="field-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </span>
                <input
                  id="email-input"
                  type="email"
                  name="email"
                  className="field-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  aria-required="true"
                  aria-describedby={error ? 'error-msg' : undefined}
                />
              </div>
            </div>

            {/* Password field */}
            <div className="field-group">
              <div className="label-row">
                <label htmlFor="password-input" className="field-label">Password</label>
                <a href="#" className="forgot-link" tabIndex="0">Forgot password?</a>
              </div>
              <div className="field-wrapper">
                <span className="field-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <input
                  id="password-input"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="field-input"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  aria-required="true"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                      <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              id="login-submit-btn"
              type="submit"
              className={`submit-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
              aria-busy={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  {isLoginMode ? 'Signing in…' : 'Signing up…'}
                </>
              ) : (
                <>
                  {isLoginMode ? 'Sign In' : 'Sign Up'}
                  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="divider" aria-hidden="true">
            <span>or continue with</span>
          </div>

          {/* Social buttons */}
          <div className="social-btns">
            <button id="google-login-btn" type="button" className="social-btn" aria-label="Continue with Google">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button id="github-login-btn" type="button" className="social-btn" aria-label="Continue with GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </button>
          </div>

          {/* Sign up link */}
          <p className="signup-text">
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <a href="#" className="signup-link" onClick={(e) => { e.preventDefault(); setIsLoginMode(!isLoginMode); setError(''); }} tabIndex="0">
              {isLoginMode ? 'Create one free →' : 'Sign in here →'}
            </a>
          </p>
        </div>

        {/* Stats bar */}
        <div className="stats-bar" aria-label="Platform statistics">
          <div className="stat">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Quizzes</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="stat">
            <span className="stat-number">500K+</span>
            <span className="stat-label">Players</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Categories</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
