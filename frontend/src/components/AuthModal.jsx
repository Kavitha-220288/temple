gitimport React, { useState } from 'react';
import { translations } from '../i18n';
import { firebaseAuth } from '../firebase';

export default function AuthModal({ currentLang, isOpen, onClose, onAuthSuccess }) {
  const [view, setView] = useState('login'); // 'login' | 'register' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const t = translations[currentLang] || translations.en;

  if (!isOpen) return null;

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setFullName('');
    setError('');
    setSuccess('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const user = await firebaseAuth.loginWithEmail(email, password);
      onAuthSuccess(user);
      handleClose();
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const user = await firebaseAuth.registerWithEmail(email, password, fullName);
      onAuthSuccess(user);
      handleClose();
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await firebaseAuth.resetPassword(email);
      setSuccess('A password reset link has been dispatched to your email address.');
      setEmail('');
    } catch (err) {
      setError(err.message || 'Failed to trigger reset link.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const user = await firebaseAuth.loginWithSocial(provider);
      onAuthSuccess(user);
      handleClose();
    } catch (err) {
      setError(err.message || `${provider} Login failed.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-modal glass-panel">
        {/* Close Button */}
        <button className="auth-close-btn" onClick={handleClose}>
          <svg viewBox="0 0 24 24" fill="currentColor" className="close-svg">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
          </svg>
        </button>

        {/* Traditional Header */}
        <div className="auth-header">
          <svg className="auth-mandala rotating-mandala" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
          </svg>
          <h2>{t.loginTitle}</h2>
          {firebaseAuth.isMock && (
            <p className="mock-badge">Demo Mode: Any credentials will authenticate</p>
          )}
        </div>

        {/* Error / Success Banners */}
        {error && <div className="alert-message alert-error">{error}</div>}
        {success && <div className="alert-message alert-success">{success}</div>}

        {/* Traditional Form Section */}
        {view === 'login' && (
          <form onSubmit={handleLogin}>
            <h3>{t.traditionalLogin}</h3>
            
            <div className="form-group">
              <label>{t.email}</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="yatri@example.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>{t.password}</label>
              <input 
                type="password" 
                className="form-control" 
                placeholder="******" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            <div className="auth-helper-links">
              <button type="button" className="text-btn" onClick={() => setView('forgot')}>{t.forgotPassword}</button>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? 'Processing...' : t.navLogin}
            </button>

            <p className="auth-toggle">
              {t.createAccount} <button type="button" className="text-btn underline" onClick={() => setView('register')}>Click Here</button>
            </p>
          </form>
        )}

        {view === 'register' && (
          <form onSubmit={handleRegister}>
            <h3>{t.createAccount}</h3>

            <div className="form-group">
              <label>{t.fullName}</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Ramesh Kumar" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>{t.email}</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="yatri@example.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>{t.password}</label>
              <input 
                type="password" 
                className="form-control" 
                placeholder="******" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? 'Processing...' : 'Register'}
            </button>

            <p className="auth-toggle">
              {t.alreadyAccount} <button type="button" className="text-btn underline" onClick={() => setView('login')}>Click Here</button>
            </p>
          </form>
        )}

        {view === 'forgot' && (
          <form onSubmit={handleForgotPassword}>
            <h3>{t.forgotPassword}</h3>
            
            <div className="form-group">
              <label>{t.email}</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="yatri@example.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? 'Sending...' : t.resetPasswordBtn}
            </button>

            <p className="auth-toggle">
              <button type="button" className="text-btn underline" onClick={() => setView('login')}>Back to Sign In</button>
            </p>
          </form>
        )}

        {/* Social Authentication Providers */}
        {view !== 'forgot' && (
          <div className="social-auth-section">
            <div className="separator-line">
              <span>Or</span>
            </div>
            <h4>{t.socialLogin}</h4>
            <div className="social-btn-row">
              {/* Google */}
              <button type="button" className="btn-social google" onClick={() => handleSocialLogin('google')} title="Google Sign In">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.74-.08-1.3-.176-1.859H12.24z" />
                </svg>
                <span>Google</span>
              </button>

              {/* GitHub */}
              <button type="button" className="btn-social github" onClick={() => handleSocialLogin('github')} title="GitHub Sign In">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub</span>
              </button>

              {/* Facebook */}
              <button type="button" className="btn-social facebook" onClick={() => handleSocialLogin('facebook')} title="Facebook Sign In">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Facebook</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
