import React, { useState } from 'react';
import { translations } from '../i18n';

export default function Donations({ currentLang, onNavHome }) {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedTemple, setSelectedTemple] = useState('Kedarnath Temple');
  const [message, setMessage] = useState('');
  const [certificateData, setCertificateData] = useState(null);
  
  const t = translations[currentLang] || translations.en;

  const templeOptions = [
    "Kedarnath Temple",
    "Meenakshi Amman Temple",
    "Kashi Vishwanath Temple",
    "Sri Venkateswara Swamy Temple",
    "Shree Siddhivinayak Temple",
    "General Heritage Preservation Fund"
  ];

  const handlePledge = (e) => {
    e.preventDefault();
    if (!donorName || !amount) return;

    // Compile certificate content
    const cert = {
      name: donorName,
      amount: amount,
      temple: selectedTemple,
      message: message,
      date: new Date().toLocaleDateString(currentLang === 'en' ? 'en-US' : 'hi-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      id: `DB-${Math.floor(100000 + Math.random() * 900000)}`
    };

    setCertificateData(cert);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setDonorName('');
    setAmount('');
    setMessage('');
    setCertificateData(null);
  };

  return (
    <div className="donations-page container">
      {/* Printable Area Wrapper */}
      <div className="no-print">
        <div className="section-title-wrap">
          <h2 className="section-title">{t.pledgeTitle}</h2>
          <p className="section-subtitle">{t.pledgeSubtitle}</p>
        </div>
      </div>

      {!certificateData ? (
        <div className="donations-container glass-panel no-print">
          <form onSubmit={handlePledge} className="donations-form">
            <div className="form-group">
              <label>{t.donorName} *</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter your full name"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>{t.pledgeAmount} *</label>
                <input 
                  type="number" 
                  className="form-control" 
                  placeholder="501, 1001, 5001"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>{t.selectTemple} *</label>
                <select 
                  className="form-control filter-select"
                  value={selectedTemple}
                  onChange={(e) => setSelectedTemple(e.target.value)}
                  required
                >
                  {templeOptions.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>{t.donationMessage}</label>
              <textarea 
                className="form-control" 
                rows="3"
                placeholder="Enter your Sankalpa (prayer wish or family names for offering blessings)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>

            <div className="form-actions-row">
              <button type="button" className="btn btn-secondary" onClick={onNavHome}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {t.pledgeBtn}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="certificate-screen-wrapper">
          {/* 1. Print Controller Box */}
          <div className="certificate-controls glass-panel no-print">
            <p className="success-banner-pledge">{t.successPledge}</p>
            <div className="control-btn-group">
              <button className="btn btn-primary" onClick={handlePrint}>
                <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
                Print Certificate
              </button>
              <button className="btn btn-secondary" onClick={handleReset}>
                Make Another Pledge
              </button>
            </div>
          </div>

          {/* 2. Beautiful printable certificate layout */}
          <div id="dharmik-certificate" className="certificate-frame glass-panel">
            <div className="certificate-border-inner">
              <div className="certificate-header">
                <svg className="certificate-mandala rotating-mandala" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
                </svg>
                <h2>{t.certTitle}</h2>
                <div className="certificate-divider"></div>
              </div>

              <div className="certificate-body">
                <p className="cert-intro">{t.certThanks}</p>
                <h3 className="cert-donor-name">{certificateData.name}</h3>
                <p className="cert-text">
                  {t.certBody}
                </p>
                <div className="cert-details-block">
                  <div className="cert-detail-item">
                    <span>Temple Beneficiary:</span>
                    <strong>{certificateData.temple}</strong>
                  </div>
                  <div className="cert-detail-item">
                    <span>Sankalpa Pledge Amount:</span>
                    <strong className="gold-text">₹ {certificateData.amount}</strong>
                  </div>
                </div>
                {certificateData.message && (
                  <p className="cert-sankalpa-msg">"Sankalpa: {certificateData.message}"</p>
                )}
              </div>

              <div className="certificate-footer">
                <div className="cert-signature-block">
                  <span className="signature-line"></span>
                  <span className="signature-title">{t.certVerified}</span>
                </div>
                <div className="cert-seal-block">
                  <div className="certificate-seal">
                    <span>SEAL</span>
                  </div>
                </div>
                <div className="cert-meta-block">
                  <span>Date: {certificateData.date}</span>
                  <span>ID: {certificateData.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
