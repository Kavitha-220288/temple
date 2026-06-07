import React, { useState, useEffect } from 'react';
import { translations } from '../i18n';

export default function AdminDashboard({ currentLang, currentUser, onOpenAuth }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const t = translations[currentLang] || translations.en;
  
  // Verify if current user is admin. If in mock auth, check for role === 'admin' or matching email
  const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.email === 'admin@devabhumi.org');

  const fetchSubmissions = () => {
    setLoading(true);
    fetch('/api/submissions')
      .then(res => {
        if (!res.ok) throw new Error('Could not retrieve submissions.');
        return res.json();
      })
      .then(data => {
        setSubmissions(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn("Express backend offline. Seeding local storage submissions.", err);
        // Emulate local submissions list
        const mockSub = JSON.parse(sessionStorage.getItem('mock_submissions') || '[]');
        if (mockSub.length === 0) {
          const seed = [
            {
              id: "1",
              name: "Stambheshwar Mahadev Temple",
              state: "Gujarat",
              city: "Kavi Kamboi",
              deity: "Shiva",
              image: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=800",
              history: "Known as the disappearing temple of India, Stambheshwar Mahadev is located in the small town of Kavi Kamboi in Gujarat. The temple is situated in the Bay of Khambhat and gets fully submerged in the Arabian Sea during high tides, reappearing completely as the tide recedes. Devotees gather daily to witness this natural phenomenon.",
              contributorName: "Ramesh Kumar Patel",
              contributorEmail: "ramesh.patel@example.com",
              approved: false,
              submittedAt: new Date().toISOString()
            }
          ];
          sessionStorage.setItem('mock_submissions', JSON.stringify(seed));
          setSubmissions(seed);
        } else {
          setSubmissions(mockSub);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isAdmin) {
      fetchSubmissions();
    }
  }, [isAdmin]);

  const handleApprove = async (id) => {
    setMsg('');
    setError('');
    try {
      const response = await fetch(`/api/submissions/${id}/approve`, {
        method: 'POST'
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to approve.');
      setMsg(data.message);
      fetchSubmissions();
    } catch (err) {
      console.warn("Express backend offline. Executing local mock approval.");
      // Fallback update in session mock submissions
      const mockSub = JSON.parse(sessionStorage.getItem('mock_submissions') || '[]');
      const updated = mockSub.map(sub => sub.id === id ? { ...sub, approved: true } : sub);
      sessionStorage.setItem('mock_submissions', JSON.stringify(updated));
      setMsg("Demo Mode: Story approved and published locally!");
      // Emulate refresh
      setSubmissions(updated);
    }
  };

  const handleDelete = async (id) => {
    setMsg('');
    setError('');
    try {
      const response = await fetch(`/api/submissions/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to delete.');
      setMsg(data.message);
      fetchSubmissions();
    } catch (err) {
      console.warn("Express backend offline. Executing local mock rejection.");
      const mockSub = JSON.parse(sessionStorage.getItem('mock_submissions') || '[]');
      const filtered = mockSub.filter(sub => sub.id !== id);
      sessionStorage.setItem('mock_submissions', JSON.stringify(filtered));
      setMsg("Demo Mode: Story rejected and deleted locally!");
      setSubmissions(filtered);
    }
  };

  // Restrict display if not admin
  if (!isAdmin) {
    return (
      <div className="admin-lock-screen container">
        <div className="admin-lock-card glass-panel">
          <svg className="lock-svg-icon floating-anim" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
          </svg>
          <h2>Access Restricted</h2>
          <p>You must be authenticated as a verified DevaBhumi Portal Administrator to access content moderation controls.</p>
          
          <div className="admin-credentials-hint">
            <strong>Administrator Credentials (for testing):</strong>
            <p>Email: <code>admin@devabhumi.org</code></p>
            <p>Password: <code>admin123</code></p>
          </div>

          <button className="btn btn-primary" onClick={onOpenAuth}>
            Sign In as Admin
          </button>
        </div>
      </div>
    );
  }

  const pendingSubmissions = submissions.filter(s => !s.approved);
  const approvedSubmissions = submissions.filter(s => s.approved);

  return (
    <div className="admin-dashboard-page container">
      <div className="section-title-wrap">
        <h2 className="section-title">{t.navAdmin}</h2>
        <p className="section-subtitle">{t.adminTitle}</p>
      </div>

      {msg && <div className="alert-message alert-success">{msg}</div>}
      {error && <div className="alert-message alert-error">{error}</div>}

      <div className="admin-grid-layout">
        {/* Column 1: Pending stories */}
        <section className="admin-col-pending">
          <h3>
            {t.adminPending}
            <span className="count-bubble">{pendingSubmissions.length}</span>
          </h3>

          {loading ? (
            <div className="loading-state">
              <span className="spinner-icon">🔄</span>
              <span>Loading submissions...</span>
            </div>
          ) : pendingSubmissions.length === 0 ? (
            <div className="empty-state-panel glass-panel">
              <p>{t.noPending}</p>
            </div>
          ) : (
            <div className="submissions-vertical-list">
              {pendingSubmissions.map(sub => (
                <div key={sub.id} className="submission-card glass-panel">
                  <div className="sub-header-row">
                    <h4>{sub.name}</h4>
                    <span className="sub-badge-deity">{sub.deity}</span>
                  </div>
                  <div className="sub-meta-line">
                    <span>{sub.city}, {sub.state}</span>
                    <span>Submitted by: <strong>{sub.contributorName}</strong> ({sub.contributorEmail})</span>
                  </div>
                  <p className="sub-story-preview">{sub.history}</p>
                  {sub.image && (
                    <a href={sub.image} target="_blank" rel="noopener noreferrer" className="sub-image-link text-btn underline">
                      View Submitted Image Link
                    </a>
                  )}
                  <div className="sub-action-row">
                    <button className="btn btn-secondary delete-btn-accent" onClick={() => handleDelete(sub.id)}>
                      {t.deleteBtn}
                    </button>
                    <button className="btn btn-primary approve-btn-accent" onClick={() => handleApprove(sub.id)}>
                      {t.approveBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Column 2: Approved stories */}
        <section className="admin-col-approved">
          <h3>
            {t.adminApproved}
            <span className="count-bubble bg-gold">{approvedSubmissions.length}</span>
          </h3>

          {approvedSubmissions.length === 0 ? (
            <div className="empty-state-panel glass-panel">
              <p>{t.noApproved}</p>
            </div>
          ) : (
            <div className="submissions-vertical-list">
              {approvedSubmissions.map(sub => (
                <div key={sub.id} className="submission-card glass-panel approved-border">
                  <div className="sub-header-row">
                    <h4>{sub.name}</h4>
                    <span className="sub-badge-deity bg-gold-badge">{sub.deity}</span>
                  </div>
                  <div className="sub-meta-line">
                    <span>{sub.city}, {sub.state}</span>
                    <span>Contributor: {sub.contributorName}</span>
                  </div>
                  <div className="sub-action-row">
                    <span className="status-label-approved">✓ Published on Portal</span>
                    <button className="btn btn-secondary delete-btn-mini" onClick={() => handleDelete(sub.id)} title="Remove story from portal">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
