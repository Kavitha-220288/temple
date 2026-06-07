import React, { useState } from 'react';
import { translations } from '../i18n';

export default function Navbar({ currentLang, setCurrentLang, currentUser, onLogout, onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const t = translations[currentLang] || translations.en;

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'sa', name: 'संस्कृतम्' }
  ];

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const toggleLangDropdown = () => setLangDropdownOpen(!langDropdownOpen);

  const handleLangChange = (code) => {
    setCurrentLang(code);
    setLangDropdownOpen(false);
  };

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar-container">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <a href="#/" className="navbar-logo" onClick={handleNavClick}>
          <svg className="logo-svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
          </svg>
          <span className="logo-text">{t.heroTitle}</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="navbar-links-desktop">
          <a href="#/" className="nav-item">{t.navHome}</a>
          <a href="#/contribute" className="nav-item">{t.navContribute}</a>
          <a href="#/donations" className="nav-item">{t.navDonations}</a>
          <a href="#/admin" className="nav-item">{t.navAdmin}</a>
          <a href="#/panchang" className="nav-item">{t.navPanchang}</a>
        </div>

        {/* Actions (Language & Login) */}
        <div className="navbar-actions-desktop">
          {/* Language Selector */}
          <div className="lang-selector-wrapper">
            <button className="btn btn-glass lang-btn" onClick={toggleLangDropdown}>
              <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.4z" />
              </svg>
              {languages.find(l => l.code === currentLang)?.name}
              <svg className={`chevron-icon ${langDropdownOpen ? 'rotated' : ''}`} viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
              </svg>
            </button>
            {langDropdownOpen && (
              <div className="lang-dropdown glass-panel">
                {languages.map(lang => (
                  <button 
                    key={lang.code} 
                    className={`lang-option ${currentLang === lang.code ? 'active' : ''}`} 
                    onClick={() => handleLangChange(lang.code)}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Sign In / Account Details */}
          {currentUser ? (
            <div className="user-profile-menu">
              <img src={currentUser.photoURL} alt={currentUser.displayName} className="user-avatar" />
              <span className="user-name">{currentUser.displayName.split(' ')[0]}</span>
              <button className="btn btn-secondary btn-logout-icon" onClick={onLogout} title={t.navLogout}>
                <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 17v-3H9v-4h7V7l5 5-5 5M14 2a2 2 0 0 1 2 2v2h-2V4H5v16h9v-2h2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9z" />
                </svg>
              </button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={onOpenAuth}>
              <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
              {t.navLogin}
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="navbar-burger" onClick={toggleMobileMenu}>
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="menu-toggle-icon">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="menu-toggle-icon">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-panel">
          <div className="mobile-drawer-links">
            <a href="#/" className="mobile-nav-item" onClick={handleNavClick}>{t.navHome}</a>
            <a href="#/contribute" className="mobile-nav-item" onClick={handleNavClick}>{t.navContribute}</a>
            <a href="#/donations" className="mobile-nav-item" onClick={handleNavClick}>{t.navDonations}</a>
            <a href="#/admin" className="mobile-nav-item" onClick={handleNavClick}>{t.navAdmin}</a>
            <a href="#/panchang" className="mobile-nav-item" onClick={handleNavClick}>{t.navPanchang}</a>
          </div>
          
          <hr className="drawer-separator" />
          
          <div className="mobile-drawer-actions">
            {/* Lang List */}
            <div className="mobile-lang-list">
              {languages.map(lang => (
                <button 
                  key={lang.code} 
                  className={`mobile-lang-btn ${currentLang === lang.code ? 'active' : ''}`}
                  onClick={() => {
                    handleLangChange(lang.code);
                    handleNavClick();
                  }}
                >
                  {lang.name}
                </button>
              ))}
            </div>

            {/* Account Option */}
            {currentUser ? (
              <div className="mobile-user-info">
                <div className="mobile-user-header">
                  <img src={currentUser.photoURL} alt={currentUser.displayName} className="user-avatar" />
                  <span>{currentUser.displayName}</span>
                </div>
                <button className="btn btn-secondary w-full" onClick={() => {
                  onLogout();
                  handleNavClick();
                }}>
                  {t.navLogout}
                </button>
              </div>
            ) : (
              <button className="btn btn-primary w-full" onClick={() => {
                onOpenAuth();
                handleNavClick();
              }}>
                {t.navLogin}
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
