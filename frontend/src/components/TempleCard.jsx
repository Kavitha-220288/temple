import React from 'react';
import { translations } from '../i18n';

export default function TempleCard({ currentLang, temple, onViewDetails }) {
  const t = translations[currentLang] || translations.en;

  // Shorten history for preview
  const previewHistory = temple.history.length > 120
    ? `${temple.history.substring(0, 117)}...`
    : temple.history;

  return (
    <div className="temple-card glass-panel">
      {/* Temple Thumbnail Image */}
      <div className="temple-card-image-wrap">
        <img src={temple.image} alt={temple.name} className="temple-card-img" />
        <div className="temple-card-badge-deity">{temple.deity}</div>
      </div>

      {/* Temple Card Body */}
      <div className="temple-card-body">
        <div className="temple-card-location">
          <svg className="location-icon-mini" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <span>{temple.city}, {temple.state}</span>
        </div>
        
        <h3 className="temple-card-title">{temple.name}</h3>
        
        {temple.isUserContributed && (
          <div className="contributed-badge">
            {t.contributedBy}: {temple.contributorName}
          </div>
        )}

        <p className="temple-card-history">{previewHistory}</p>
        
        <div className="temple-card-info-row">
          <div className="info-stat">
            <span className="info-stat-lbl">{t.morningDarshan}</span>
            <span className="info-stat-val">{temple.darshanTimings?.morning || 'N/A'}</span>
          </div>
          <div className="info-stat">
            <span className="info-stat-lbl">{t.eveningDarshan}</span>
            <span className="info-stat-val">{temple.darshanTimings?.evening || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="temple-card-footer">
        <button className="btn btn-primary w-full btn-card" onClick={() => onViewDetails(temple.id)}>
          {t.exploreHeritage}
          <svg className="arrow-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
