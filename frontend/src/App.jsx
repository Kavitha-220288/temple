import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import TempleDetails from './pages/TempleDetails';
import Contribute from './pages/Contribute';
import Donations from './pages/Donations';
import AdminDashboard from './pages/AdminDashboard';
import Panchang from './pages/Panchang';
import { getCurrentUser } from './firebase';
import { translations } from './i18n';

export default function App() {
  const [currentLang, setCurrentLang] = useState('en');
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [authModalOpen, setAuthModalOpen] = useState(false);
  
  // Custom Hash Router State
  const [currentRoute, setCurrentRoute] = useState(window.location.hash || '#/');

  const t = translations[currentLang] || translations.en;

  // Listen to hash changes for routing
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash || '#/');
      window.scrollTo(0, 0); // Reset scroll to top
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogout = () => {
    import('./firebase').then(({ firebaseAuth }) => {
      firebaseAuth.logout().then(() => {
        setCurrentUser(null);
      });
    });
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setAuthModalOpen(false);
  };

  // Route Resolver Hook
  const renderRouteComponent = () => {
    const route = currentRoute;

    if (route.startsWith('#/temple/')) {
      const templeId = route.replace('#/temple/', '');
      return (
        <TempleDetails 
          currentLang={currentLang} 
          templeId={templeId} 
          onBack={() => window.location.hash = '#/'} 
        />
      );
    }

    switch (route) {
      case '#/contribute':
        return (
          <Contribute 
            currentLang={currentLang} 
            onNavHome={() => window.location.hash = '#/'} 
          />
        );
      case '#/donations':
        return (
          <Donations 
            currentLang={currentLang} 
            onNavHome={() => window.location.hash = '#/'} 
          />
        );
      case '#/admin':
        return (
          <AdminDashboard 
            currentLang={currentLang} 
            currentUser={currentUser} 
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        );
      case '#/panchang':
        return (
          <Panchang 
            currentLang={currentLang} 
          />
        );
      case '#/':
      default:
        return (
          <Home 
            currentLang={currentLang} 
            onViewDetails={(id) => window.location.hash = `#/temple/${id}`}
            onNavTo={(hash) => window.location.hash = hash}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* 1. Header Navigation Bar */}
      <Navbar 
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* 2. Page Router Outlet */}
      <main className="app-main-outlet">
        {renderRouteComponent()}
      </main>

      {/* 3. Global Auth Sign In Modal */}
      <AuthModal 
        currentLang={currentLang}
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* 4. Premium Traditional Footer */}
      <footer className="app-footer">
        <div className="container footer-grid">
          <div className="footer-brand-col">
            <div className="footer-logo">
              <svg className="logo-svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
              </svg>
              <span>{t.heroTitle}</span>
            </div>
            <p className="footer-desc">
              Dedicated to preserving the history, legends, and architectural grandeur of India's ancient temples. Empowering pilgrims with authentic datasets.
            </p>
          </div>
          
          <div className="footer-links-col">
            <h4>Quick Pilgrimage Links</h4>
            <div className="footer-links-list">
              <a href="#/">{t.navHome}</a>
              <a href="#/contribute">{t.navContribute}</a>
              <a href="#/donations">{t.navDonations}</a>
              <a href="#/admin">{t.navAdmin}</a>
              <a href="#/panchang">{t.navPanchang}</a>
            </div>
          </div>

          <div className="footer-contacts-col">
            <h4>Heritage Helpline</h4>
            <p>Direct Dial Assistance: <strong>1800-DEVA-BHUMI</strong></p>
            <p>Support Email: <code>helpline@devabhumi.org</code></p>
            <div className="footer-credentials-badge">
              <span>National Preserver Accreditation: <strong>Verified</strong></span>
            </div>
          </div>
        </div>
        
        <hr className="footer-separator-line" />
        
        <div className="container footer-bottom">
          <p>© 2026 DevaBhumi Portal. All Rights Reserved. Digitally Preserved for Heritage Tourism.</p>
          <div className="footer-seals">
            <span>Swachh Bharat Tourist Trust</span>
            <span>•</span>
            <span>Dharmik Sanrakshan Trust</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
