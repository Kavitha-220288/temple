import React, { useState, useEffect } from 'react';
import { translations } from '../i18n';
import TempleCard from '../components/TempleCard';
import MediaCard from '../components/MediaCard';

export default function Home({ currentLang, onViewDetails, onNavTo }) {
  const [temples, setTemples] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDeity, setSelectedDeity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const t = translations[currentLang] || translations.en;

  // Static list of devotional mantras for the Home Page player
  const generalMantras = [
    {
      id: "ganesha",
      deity: "Ganesha",
      text: "Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||",
      translation: "O Lord Ganesha, of curved trunk and massive body, whose brilliance is equal to millions of suns. Please make all my endeavors free of obstacles, always.",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
      id: "shiva",
      deity: "Shiva",
      text: "Om Namah Shivaya | Har Har Mahadev ||",
      translation: "I bow to Shiva, the supreme purifier and destroyer of darkness. Hail Lord Shiva!",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
      id: "devi",
      deity: "Shakti",
      text: "Ya Devi Sarvabhuteshu Matri Rupena Samsthita | Namastasyai Namastasyai Namastasyai Namo Namah ||",
      translation: "To that Goddess who in all beings is established in the form of Mother, salutations to Her, salutations, salutations to Her again and again.",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    }
  ];

  const [activeMantra, setActiveMantra] = useState(generalMantras[0]);

  // Fetch temples from Express server
  useEffect(() => {
    fetch('/api/temples')
      .then(res => {
        if (!res.ok) throw new Error('API server returned an error.');
        return res.json();
      })
      .then(data => {
        setTemples(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn("Express backend API unavailable. Seeding local fallback database.", err);
        // Fallback seed database inside react in case backend is offline
        import('../../../backend/database/temples.json')
          .then(module => {
            setTemples(module.default || []);
            setLoading(false);
          })
          .catch(() => {
            setError('Failed to load temple configurations.');
            setLoading(false);
          });
      });
  }, []);

  // Compute unique states and deities for filter dropdowns
  const uniqueStates = [...new Set(temples.map(t => t.state))].sort();
  const uniqueDeities = [...new Set(temples.map(t => t.deity))].sort();

  // Filter temples based on search terms, state, and deity selection
  const filteredTemples = temples.filter(temple => {
    const matchesSearch = 
      temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.deity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.state.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesState = selectedState === '' || temple.state === selectedState;
    const matchesDeity = selectedDeity === '' || temple.deity === selectedDeity;

    return matchesSearch && matchesState && matchesDeity;
  });

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <header className="hero-section">
        <div className="container hero-inner">
          <svg className="hero-mandala rotating-mandala" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
          </svg>
          <h1 className="hero-title">{t.heroTitle}</h1>
          <p className="hero-tagline">{t.heroSubtitle}</p>

          {/* Search Box */}
          <div className="search-panel-wrapper glass-panel">
            <div className="search-bar">
              <svg className="search-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <input 
                type="text" 
                className="search-input" 
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="filter-dropdowns">
              {/* State Filter */}
              <select 
                className="filter-select"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                <option value="">{t.allStates}</option>
                {uniqueStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>

              {/* Deity Filter */}
              <select 
                className="filter-select"
                value={selectedDeity}
                onChange={(e) => setSelectedDeity(e.target.value)}
              >
                <option value="">{t.allDeities}</option>
                {uniqueDeities.map(deity => (
                  <option key={deity} value={deity}>{deity}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Featured Grid */}
      <section className="featured-section container">
        <div className="section-title-wrap">
          <h2 className="section-title">{t.featuredTemples}</h2>
          <p className="section-subtitle">Sacred abodes of architectural brilliance and historical legend</p>
        </div>

        {loading ? (
          <div className="loading-state">
            <svg className="spinner-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2A10 10 0 1 0 22 12A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8A8 8 0 0 1 12 20Z" opacity=".2"/>
              <path d="M12 4V2A10 10 0 0 0 2 12h2a8 8 0 0 1 8-8Z"/>
            </svg>
            <span>Loading divine sites...</span>
          </div>
        ) : error ? (
          <div className="error-state">{error}</div>
        ) : filteredTemples.length === 0 ? (
          <div className="empty-state">
            <p>No temples matched your search filters. Try modifying your search criteria.</p>
          </div>
        ) : (
          <div className="grid-cols-3">
            {filteredTemples.map(temple => (
              <TempleCard 
                key={temple.id} 
                currentLang={currentLang} 
                temple={temple} 
                onViewDetails={onViewDetails} 
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. Devotional Mantra Player (Home Page Accent) */}
      <section className="home-mantra-section container">
        <div className="section-title-wrap">
          <h2 className="section-title">Nitya Chants</h2>
          <p className="section-subtitle">Listen to daily prayer mantras for positive energy and peace</p>
        </div>

        <div className="mantra-player-flex glass-panel">
          <div className="mantra-picker-list">
            {generalMantras.map(mantra => (
              <button 
                key={mantra.id} 
                className={`mantra-picker-btn ${activeMantra.id === mantra.id ? 'active' : ''}`}
                onClick={() => setActiveMantra(mantra)}
              >
                <svg className="flower-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 8c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z" />
                </svg>
                {mantra.deity} Mantra
              </button>
            ))}
          </div>

          <div className="mantra-picker-player">
            <MediaCard 
              currentLang={currentLang}
              mantraText={activeMantra.text}
              mantraTranslation={activeMantra.translation}
              audioUrl={activeMantra.audioUrl}
            />
          </div>
        </div>
      </section>

      {/* 4. Be a Contributor Callout */}
      <section className="contributor-cta container">
        <div className="cta-panel glass-panel">
          <div className="cta-content">
            <h2>{t.contributorSection}</h2>
            <p>{t.contributorSubtitle}</p>
          </div>
          <div className="cta-action">
            <button className="btn btn-primary btn-cta" onClick={() => onNavTo('/contribute')}>
              {t.navContribute}
              <svg className="cta-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
