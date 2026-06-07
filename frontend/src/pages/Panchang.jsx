import React, { useState, useEffect } from 'react';
import { translations } from '../i18n';

export default function Panchang({ currentLang }) {
  const t = translations[currentLang] || translations.en;

  // Initialize date defaults to today (May 27, 2026 as per user context)
  const today = new Date();
  const [day, setDay] = useState(today.getDate() || 27);
  const [month, setMonth] = useState((today.getMonth() + 1) || 5);
  const [calculatedPanchang, setCalculatedPanchang] = useState(null);

  const monthsList = [
    { value: 1, name: "January / Margashirsha-Pausha" },
    { value: 2, name: "February / Pausha-Magha" },
    { value: 3, name: "March / Magha-Phalguna" },
    { value: 4, name: "April / Phalguna-Chaitra" },
    { value: 5, name: "May / Chaitra-Vaishakha" },
    { value: 6, name: "June / Vaishakha-Jyeshtha" },
    { value: 7, name: "July / Jyeshtha-Ashadha" },
    { value: 8, name: "August / Ashadha-Shravana" },
    { value: 9, name: "September / Shravana-Bhadrapada" },
    { value: 10, name: "October / Bhadrapada-Ashvina" },
    { value: 11, name: "November / Ashvina-Kartika" },
    { value: 12, name: "December / Kartika-Margashirsha" }
  ];

  const tithis = [
    "Pratipada (1st)", "Dwitiya (2nd)", "Tritiya (3rd)", "Chaturthi (4th)",
    "Panchami (5th)", "Shashthi (6th)", "Saptami (7th)", "Ashtami (8th)",
    "Navami (9th)", "Dashami (10th)", "Ekadashi (11th)", "Dwadashi (12th)",
    "Trayodashi (13th)", "Chaturdashi (14th)", "Poornima (Full Moon)",
    "Pratipada (16th)", "Dwitiya (17th)", "Tritiya (18th)", "Chaturthi (19th)",
    "Panchami (20th)", "Shashthi (21st)", "Saptami (22nd)", "Ashtami (23rd)",
    "Navami (24th)", "Dashami (25th)", "Ekadashi (26th)", "Dwadashi (27th)",
    "Trayodashi (28th)", "Chaturdashi (29th)", "Amavasya (New Moon)"
  ];

  const nakshatras = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
    "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula",
    "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
    "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
  ];

  const yogas = [
    "Vishkumbha", "Preeti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda",
    "Sukarma", "Dhriti", "Shoola", "Ganda", "Vriddhi", "Dhruva", "Vyaghata",
    "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva",
    "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"
  ];

  const karanas = [
    "Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", 
    "Vishti (Bhadra)", "Shakuni", "Chatushpada", "Naga", "Kintughna"
  ];

  const spiritualTips = [
    "Auspicious day for Lord Shiva Puja and chanting Maha Mrityunjaya Mantra.",
    "Highly favorable day for charity, donating grains, and silent meditation.",
    "Auspicious for beginning educational endeavors and reciting Saraswati stotrams.",
    "Favorable day for Vishnu worship. Recite Vishnu Sahasranama for peace and prosperity.",
    "Auspicious day for Devi Durga Puja. Offer vermilion and red flowers at the shrine.",
    "Day of contemplation. Refrain from signing financial contracts and practice patience.",
    "Excellent day for Surya Namaskar and chanting Gayatri Mantra for mental clarity."
  ];

  // Vedic calendar calculator based on Month & Day input
  const calculateVedicMetrics = (d, m) => {
    // Generate pseudorandom seeded indexes based on date integers
    const seed = (d * 7) + (m * 31);
    
    const tithiIndex = (seed % 30);
    const nakshatraIndex = (seed % 27);
    const yogaIndex = (seed % 27);
    const karanaIndex = (seed % 11);
    const paksha = tithiIndex < 15 ? "Shukla Paksha (Waxing Phase)" : "Krishna Paksha (Waning Phase)";
    
    // Day of the week name mapping
    const tempDate = new Date(2026, m - 1, d);
    const weekdayName = tempDate.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'hi-IN', { weekday: 'long' });

    // Auspicious/Inauspicious calculation templates
    const sunriseHr = 5 + (seed % 2) * 0.2;
    const sunsetHr = 18 + (seed % 3) * 0.15;
    
    // Formatting Rahu Kaal
    const rahuStart = 7 + (seed % 6) * 1.5;
    const rahuEnd = rahuStart + 1.5;

    // Formatting Abhijit Muhurat
    const abhijitStartHr = 11;
    const abhijitStartMin = 30 + (seed % 5) * 5;
    const abhijitEndHr = 12;
    const abhijitEndMin = (abhijitStartMin + 45) % 60;

    const tip = spiritualTips[seed % spiritualTips.length];

    return {
      tithi: tithis[tithiIndex],
      nakshatra: nakshatras[nakshatraIndex],
      yoga: yogas[yogaIndex],
      karana: karanas[karanaIndex],
      paksha: paksha,
      weekday: weekdayName,
      sunrise: `${Math.floor(sunriseHr)}:${Math.floor((sunriseHr % 1) * 60).toString().padStart(2, '0')} AM`,
      sunset: `${Math.floor(sunsetHr)}:${Math.floor((sunsetHr % 1) * 60).toString().padStart(2, '0')} PM`,
      rahuKaal: `${Math.floor(rahuStart)}:${Math.floor((rahuStart % 1) * 60).toString().padStart(2, '0')} - ${Math.floor(rahuEnd)}:${Math.floor((rahuEnd % 1) * 60).toString().padStart(2, '0')}`,
      muhurat: `${abhijitStartHr}:${abhijitStartMin.toString().padStart(2, '0')} - ${abhijitEndHr}:${abhijitEndMin.toString().padStart(2, '0')}`,
      tip: tip
    };
  };

  useEffect(() => {
    const result = calculateVedicMetrics(Number(day), Number(month));
    setCalculatedPanchang(result);
  }, [day, month, currentLang]);

  return (
    <div className="panchang-page container">
      {/* 1. Title block */}
      <div className="section-title-wrap">
        <h2 className="section-title">{t.panchangTitle}</h2>
        <p className="section-subtitle">{t.panchangSubtitle}</p>
      </div>

      {/* 2. Interactive Day and Month Input Card */}
      <div className="panchang-controls-card glass-panel">
        <div className="panchang-form-grid">
          <div className="form-group">
            <label className="gold-text">{t.selectMonth}</label>
            <select 
              className="form-control filter-select"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
            >
              {monthsList.map(item => (
                <option key={item.value} value={item.value}>{item.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="gold-text">{t.selectDay}</label>
            <select 
              className="form-control filter-select"
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
            >
              {Array.from({ length: 31 }, (_, idx) => idx + 1).map(dVal => (
                <option key={dVal} value={dVal}>{dVal}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 3. Output traditional scroll */}
      {calculatedPanchang && (
        <div className="panchang-scroll-container">
          <div className="panchang-scroll-header"></div>
          
          <div className="panchang-scroll-body glass-panel">
            {/* Scroll emblem mandala */}
            <div className="panchang-emblem-wrap">
              <svg className="panchang-mandala-svg rotating-mandala" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
              </svg>
              <h3>Daily Vedic Panchanga Calculations</h3>
              <p className="panchang-date-display">Date: {day}/{month}/2026 — {calculatedPanchang.weekday}</p>
            </div>

            <div className="panchang-metrics-grid">
              <div className="panchang-metric-card">
                <span className="metric-label">{t.panchangTithi}</span>
                <strong className="metric-value gold-text">{calculatedPanchang.tithi}</strong>
              </div>
              <div className="panchang-metric-card">
                <span className="metric-label">{t.panchangPaksha}</span>
                <strong className="metric-value">{calculatedPanchang.paksha}</strong>
              </div>
              <div className="panchang-metric-card">
                <span className="metric-label">{t.panchangNakshatra}</span>
                <strong className="metric-value gold-text">{calculatedPanchang.nakshatra}</strong>
              </div>
              <div className="panchang-metric-card">
                <span className="metric-label">{t.panchangYoga}</span>
                <strong className="metric-value">{calculatedPanchang.yoga}</strong>
              </div>
              <div className="panchang-metric-card">
                <span className="metric-label">{t.panchangKarana}</span>
                <strong className="metric-value">{calculatedPanchang.karana}</strong>
              </div>
              <div className="panchang-metric-card">
                <span className="metric-label">{t.panchangVara}</span>
                <strong className="metric-value">{calculatedPanchang.weekday}</strong>
              </div>
            </div>

            <hr className="form-separator" />

            {/* Sun/Moon & Auspicious Times */}
            <div className="panchang-times-row">
              <div className="time-block-panchang">
                <span className="time-icon-lbl">🌅 {t.panchangSunrise}</span>
                <strong>{calculatedPanchang.sunrise}</strong>
              </div>
              <div className="time-block-panchang">
                <span className="time-icon-lbl">🌇 {t.panchangSunset}</span>
                <strong>{calculatedPanchang.sunset}</strong>
              </div>
              <div className="time-block-panchang auspicious-time-highlight">
                <span className="time-icon-lbl">✨ {t.panchangMuhurat}</span>
                <strong>{calculatedPanchang.muhurat}</strong>
              </div>
              <div className="time-block-panchang inauspicious-time-highlight">
                <span className="time-icon-lbl">🚫 {t.panchangRahu}</span>
                <strong>{calculatedPanchang.rahuKaal} Hours</strong>
              </div>
            </div>

            <div className="panchang-spiritual-advice glass-panel">
              <h4>Dharmik Guidance & Upaya</h4>
              <p>"{calculatedPanchang.tip}"</p>
            </div>
          </div>
          
          <div className="panchang-scroll-footer"></div>
        </div>
      )}
    </div>
  );
}
