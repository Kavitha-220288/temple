import React, { useState, useRef, useEffect } from 'react';
import { translations } from '../i18n';

export default function MediaCard({ currentLang, mantraText, mantraTranslation, audioUrl, youtubeId }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);
  
  const t = translations[currentLang] || translations.en;

  // Handle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  // Sync state on audio events
  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
    }
  };

  const onAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Handle Timeline Scrubbing
  const handleScrub = (e) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  // Format Time (MM:SS)
  const formatTime = (time) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Reset audio when source changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [audioUrl]);

  return (
    <div className="media-section">
      {/* 1. Custom Audio Mantra Card */}
      {audioUrl && (
        <div className="mantra-player-card glass-panel">
          <audio 
            ref={audioRef} 
            src={audioUrl} 
            onTimeUpdate={onTimeUpdate} 
            onLoadedMetadata={onLoadedMetadata} 
            onEnded={onAudioEnded}
          />
          <div className="mantra-header">
            <svg className="mantra-symbol-icon rotating-mandala" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C11.5 2 11 2.5 11 3.5C11 4.5 11.5 5 12 5C12.5 5 13 4.5 13 3.5C13 2.5 12.5 2 12 2M12 6C9.24 6 7 8.24 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 8.24 14.76 6 12 6M12 8C13.66 8 15 9.34 15 11C15 12.66 13.66 14 12 14C10.34 14 9 12.66 9 11C9 9.34 10.34 8 12 8M12 17C9.5 17 6.8 18.2 5.5 19.5C5.1 19.9 5.1 20.6 5.5 21C5.9 21.4 6.6 21.4 7 21C8 20 10 19 12 19C14 19 16 20 17 21C17.4 21.4 18.1 21.4 18.5 21C18.9 20.6 18.9 19.9 18.5 19.5C17.2 18.2 14.5 17 12 17Z" />
            </svg>
            <h3>{t.mantraTitle}</h3>
          </div>
          
          <div className="mantra-content">
            <p className="mantra-sanskrit">{mantraText}</p>
            <p className="mantra-meaning">"{mantraTranslation}"</p>
          </div>

          <div className="audio-player-interface">
            <button className="audio-play-btn" onClick={togglePlay}>
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="player-icon">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" className="player-icon">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <div className="timeline-container">
              <span className="time-lbl">{formatTime(currentTime)}</span>
              <input 
                type="range" 
                className="timeline-slider"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleScrub}
              />
              <span className="time-lbl">{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. Youtube Video Embed Card */}
      {youtubeId && (
        <div className="video-player-card glass-panel">
          <div className="video-header">
            <svg className="video-symbol-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.58 7.187a2.886 2.886 0 0 0-2.027-2.045C17.766 4.7 12 4.7 12 4.7s-5.766 0-7.553.442a2.886 2.886 0 0 0-2.027 2.045c-.442 1.802-.442 5.563-.442 5.563s0 3.76.442 5.562a2.886 2.886 0 0 0 2.027 2.046c1.787.442 7.553.442 7.553.442s5.766 0 7.553-.442a2.886 2.886 0 0 0 2.027-2.046c.442-1.802.442-5.562.442-5.562s0-3.761-.442-5.563zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <h3>{t.videoTitle}</h3>
          </div>
          <div className="video-iframe-wrapper">
            <iframe 
              src={`https://www.youtube.com/embed/${youtubeId}`} 
              title="Temple Devotional Video" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
