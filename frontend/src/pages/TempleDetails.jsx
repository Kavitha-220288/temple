import React, { useState, useEffect } from 'react';
import { translations } from '../i18n';
import MediaCard from '../components/MediaCard';

export default function TempleDetails({ currentLang, templeId, onBack }) {
  const [temple, setTemple] = useState(null);
  const [loading, setLoading] = useState(true);
  const [callActive, setCallActive] = useState(false);
  const [callMessage, setCallMessage] = useState('');
  const [callStatus, setCallStatus] = useState('connecting'); // 'connecting' | 'active'

  const t = translations[currentLang] || translations.en;

  useEffect(() => {
    // Fetch individual temple records from Express
    fetch('/api/temples')
      .then(res => res.json())
      .then(data => {
        const found = data.find(item => item.id === templeId);
        setTemple(found);
        setLoading(false);
      })
      .catch(() => {
        // Fallback local lookup
        import('../../../backend/database/temples.json')
          .then(module => {
            const found = module.default.find(item => item.id === templeId);
            setTemple(found);
            setLoading(false);
          })
          .catch(() => {
            setLoading(false);
          });
      });
  }, [templeId]);

  if (loading) {
    return (
      <div className="container loading-container-page">
        <div className="loading-state">
          <svg className="spinner-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2v2a8 8 0 1 1-8 8H2a10 10 0 1 0 10-10Z"/></svg>
          <span>Retrieving heritage documents...</span>
        </div>
      </div>
    );
  }

  if (!temple) {
    return (
      <div className="container error-container-page">
        <h2>Temple Information Not Found</h2>
        <button className="btn btn-primary" onClick={onBack}>Go Back Home</button>
      </div>
    );
  }

  // Handle Call Simulation Keypresses
  const triggerCall = () => {
    setCallActive(true);
    setCallStatus('connecting');
    setCallMessage('');
    setTimeout(() => {
      setCallStatus('active');
      setCallMessage(t.callAgentGreeting);
    }, 1500);
  };

  const handleDial = (option) => {
    if (option === '1') {
      setCallMessage(`[Agent]: The main darshan gates are currently open from ${temple.darshanTimings?.morning || 'morning'} to ${temple.darshanTimings?.evening || 'evening'}. Special Sparsh Darshan tickets can be obtained at counters.`);
    } else if (option === '2') {
      setCallMessage(`[Agent]: Security Desk is active. Please note that mobile devices and cameras are ${temple.dressCode?.includes('banned') || temple.safetyRules?.some(r=>r.includes('ban')||r.includes('phone')) ? 'strictly restricted' : 'permitted only outside the sanctum'}. Lockers are available.`);
    } else if (option === '3') {
      setCallMessage(`[Agent]: Local transport update: High altitude treks require certified guides. Free temple shuttles are available. Nearest railway connection is: ${temple.nearbyFacilities?.transport[0] || 'nearby transit nodes'}.`);
    }
  };

  const terminateCall = () => {
    setCallActive(false);
    setCallStatus('connecting');
    setCallMessage('');
  };

  return (
    <div className="temple-details-page">
      {/* 1. Header Hero Panel */}
      <header className="temple-detail-hero" style={{ backgroundImage: `linear-gradient(to bottom, rgba(14, 13, 10, 0.4) 0%, rgba(14, 13, 10, 0.95) 100%), url(${temple.image})` }}>
        <div className="container detail-hero-inner">
          <button className="btn btn-glass btn-back" onClick={onBack}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="back-icon"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            {t.navHome}
          </button>
          
          <div className="detail-hero-meta">
            <span className="meta-deity-badge">{temple.deity}</span>
            <h1>{temple.name}</h1>
            <p className="meta-location">
              <svg className="location-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              {temple.city}, {temple.state}, India
            </p>
          </div>
        </div>
      </header>

      {/* 2. Content Layout Grid */}
      <div className="container detail-content-grid">
        {/* Left Column: History, Significance, Pooja Rules */}
        <main className="detail-main-col">
          {/* History */}
          <section className="detail-card glass-panel">
            <h2>{t.history}</h2>
            <p className="para-text">{temple.history}</p>
          </section>

          {/* Significance */}
          <section className="detail-card glass-panel">
            <h2>{t.significance}</h2>
            <p className="para-text">{temple.significance}</p>
          </section>

          {/* Rituals & Poojas */}
          <section className="detail-card glass-panel">
            <h2>{t.ritualsTitle}</h2>
            <div className="rituals-list">
              {temple.rituals?.map((ritual, idx) => (
                <div key={idx} className="ritual-item">
                  <div className="ritual-meta">
                    <span className="ritual-name">{ritual.name}</span>
                    <span className="ritual-time">{ritual.time}</span>
                  </div>
                  <p className="ritual-desc">{ritual.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Near Facilities */}
          <section className="detail-card glass-panel">
            <h2>{t.facilitiesTitle}</h2>
            <div className="facilities-grid">
              <div className="facility-block">
                <h3>{t.nearbyHotels}</h3>
                <ul>
                  {temple.nearbyFacilities?.hotels?.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
              <div className="facility-block">
                <h3>{t.nearbyTransport}</h3>
                <ul>
                  {temple.nearbyFacilities?.transport?.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </div>
            </div>
          </section>
        </main>

        {/* Right Column: Timings, Guidelines, Maps & Calling */}
        <aside className="detail-side-col">
          {/* Darshan Hours */}
          <section className="side-card glass-panel text-center">
            <h3>{t.timings}</h3>
            <div className="timing-badge-row">
              <div className="time-badge">
                <span>{t.morningDarshan}</span>
                <strong>{temple.darshanTimings?.morning || 'N/A'}</strong>
              </div>
              <div className="time-badge">
                <span>{t.eveningDarshan}</span>
                <strong>{temple.darshanTimings?.evening || 'N/A'}</strong>
              </div>
            </div>
            {temple.darshanTimings?.note && (
              <p className="timing-note">{temple.darshanTimings.note}</p>
            )}
          </section>

          {/* Dress code & Safety */}
          <section className="side-card glass-panel">
            <h3>{t.dressCodeTitle}</h3>
            <div className="guideline-block">
              <h4>{t.dressCodeLabel}</h4>
              <p>{temple.dressCode}</p>
            </div>
            <div className="guideline-block">
              <h4>{t.safetyRulesLabel}</h4>
              <ul>
                {temple.safetyRules?.map((rule, idx) => <li key={idx}>{rule}</li>)}
              </ul>
            </div>
            <div className="amenities-row">
              <div className="amenity-item">
                <span>{t.locker}</span>
                <span className={`badge-status ${temple.lockerAvailable ? 'yes' : 'no'}`}>
                  {temple.lockerAvailable ? t.yes : t.no}
                </span>
              </div>
              <div className="amenity-item">
                <span>{t.shoestand}</span>
                <span className={`badge-status ${temple.shoeStand ? 'yes' : 'no'}`}>
                  {temple.shoeStand ? t.yes : t.no}
                </span>
              </div>
            </div>
          </section>

          {/* Call Helpline Simulator */}
          <section className="side-card glass-panel text-center">
            <h3>{t.helplineTitle}</h3>
            <p className="side-card-desc">Need assistance or emergency support during your visit?</p>
            <p className="helpline-number"><strong>{temple.helpline}</strong></p>
            <button className="btn btn-primary w-full" onClick={triggerCall}>
              <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.2a.96.96 0 0 0 .25-1.02c-.36-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
              {t.callHelpline}
            </button>
          </section>

          {/* Map Location Section */}
          {temple.mapUrl && (
            <section className="side-card glass-panel">
              <h3>{t.mapTitle}</h3>
              <div className="map-iframe-container">
                <iframe 
                  src={temple.mapUrl} 
                  title={`${temple.name} Location Map`}
                  width="100%" 
                  height="220" 
                  style={{ border: 0, borderRadius: '8px' }} 
                  allowFullScreen="" 
                  loading="lazy"
                ></iframe>
              </div>
            </section>
          )}
        </aside>
      </div>

      {/* 3. Devotional Media section (Mantras & YouTube player) */}
      <section className="details-media-container container">
        <MediaCard 
          currentLang={currentLang}
          mantraText={temple.mantra?.text}
          mantraTranslation={temple.mantra?.translation}
          audioUrl={temple.mantra?.audioUrl}
          youtubeId={temple.youtubeId}
        />
      </section>

      {/* 4. Simulated Calling Iframe Overlay */}
      {callActive && (
        <div className="call-overlay">
          <div className="call-box glass-panel">
            <div className="call-box-header">
              <span className="calling-animation"></span>
              <h4>{temple.name} Assistance desk</h4>
            </div>
            
            <div className="call-box-body">
              {callStatus === 'connecting' ? (
                <div className="call-connecting">
                  <div className="calling-icon-pulse">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="calling-svg"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-2.2 2.2a15.045 15.045 0 0 1-6.59-6.59l2.2-2.2a.96.96 0 0 0 .25-1.02c-.36-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
                  </div>
                  <p>{t.callingAgent}</p>
                </div>
              ) : (
                <div className="call-active-state">
                  <p className="call-dialogue">{callMessage}</p>
                  
                  <div className="dialer-keypad">
                    <button className="dial-key" onClick={() => handleDial('1')}>
                      <span className="key-num">1</span>
                      <span className="key-lbl">Darshan</span>
                    </button>
                    <button className="dial-key" onClick={() => handleDial('2')}>
                      <span className="key-num">2</span>
                      <span className="key-lbl">Security</span>
                    </button>
                    <button className="dial-key" onClick={() => handleDial('3')}>
                      <span className="key-num">3</span>
                      <span className="key-lbl">Transport</span>
                    </button>
                  </div>
                  
                  <div className="call-direct-links">
                    <a href={`tel:${temple.helpline}`} className="btn btn-secondary w-full">
                      Direct Cellular Call ({temple.helpline})
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="call-box-footer">
              <button className="btn btn-primary hangup-btn" onClick={terminateCall}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="hangup-icon"><path d="M12 9c-2.2 0-4.3.4-6.2 1.1-.6.2-1 .7-1.1 1.3L4.2 14c-.1.6.2 1.2.7 1.5l2.6 1.3c.4.2.9.2 1.3-.1L10.5 15c.3-.3.5-.7.5-1.1v-1.9c1-.3 2-.5 3-.5s2 .2 3 .5v1.9c0 .4.2.8.5 1.1l1.7 1.7c.4.3.9.3 1.3.1l2.6-1.3c.5-.3.8-.9.7-1.5l-.5-2.6c-.1-.6-.5-1.1-1.1-1.3C16.3 9.4 14.2 9 12 9z"/></svg>
                Disconnect Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
