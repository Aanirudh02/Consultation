/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import './Home.css';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [showText, setShowText] = useState(false);
  const [currentAffirmation, setCurrentAffirmation] = useState(0);
  const [currentMood, setCurrentMood] = useState('calm');
  const [showMoodSelector, setShowMoodSelector] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);

  const navigate = useNavigate();

  const moods = {
    happy: {
      name: 'Happy',
      emoji: '😊',
      colors: {
        primary: '#FFD700',
        secondary: '#FFA500',
        background: 'linear-gradient(135deg, #FFE4B5 0%, #FFEAA7 50%, #FDCB6E 100%)',
        text: '#8B4513'
      },
      animation: 'sunRays',
      quote: "Happiness is not by chance, but by choice! ✨"
    },
    sad: {
      name: 'Sad',
      emoji: '😢',
      colors: {
        primary: '#6C7CE7',
        secondary: '#A29BFE',
        background: 'linear-gradient(135deg, #74B9FF 0%, #81ECEC 50%, #DCDDE1 100%)',
        text: '#2D3436'
      },
      animation: 'rainDrops',
      quote: "Every storm runs out of rain. You're stronger than you know. 💙"
    },
    angry: {
      name: 'Angry',
      emoji: '😡',
      colors: {
        primary: '#E17055',
        secondary: '#D63031',
        background: 'linear-gradient(135deg, #2D3436 0%, #636E72 50%, #B2BEC3 100%)',
        text: '#FFFFFF'
      },
      animation: 'pulseIntense',
      quote: "Transform your anger into positive action. You have the power! 🔥"
    },
    anxious: {
      name: 'Anxious',
      emoji: '😰',
      colors: {
        primary: '#00CEC9',
        secondary: '#55A3FF',
        background: 'linear-gradient(135deg, #636E72 0%, #74B9FF 50%, #81ECEC 100%)',
        text: '#2D3436'
      },
      animation: 'breathingCircle',
      quote: "Breathe in peace, breathe out anxiety. You are safe. 🌊"
    },
    loved: {
      name: 'Loved',
      emoji: '😍',
      colors: {
        primary: '#FD79A8',
        secondary: '#FDCB6E',
        background: 'linear-gradient(135deg, #FD79A8 0%, #FDCB6E 50%, #E84393 100%)',
        text: '#FFFFFF'
      },
      animation: 'floatingHearts',
      quote: "You are loved, valued, and worthy of all good things. 💖"
    },
    lonely: {
      name: 'Lonely',
      emoji: '😔',
      colors: {
        primary: '#6C5CE7',
        secondary: '#74B9FF',
        background: 'linear-gradient(135deg, #2D3436 0%, #636E72 50%, #6C5CE7 100%)',
        text: '#FFFFFF'
      },
      animation: 'twinkling',
      quote: "You're never truly alone. Connection is just one step away. ⭐"
    },
    calm: {
      name: 'Calm',
      emoji: '🧘',
      colors: {
        primary: '#00B894',
        secondary: '#55EFC4',
        background: 'linear-gradient(135deg, #55EFC4 0%, #81ECEC 50%, #74B9FF 100%)',
        text: '#2D3436'
      },
      animation: 'waves',
      quote: "Inner peace begins with a calm mind. You are centered. 🌿"
    }
  };

  const moodAffirmations = {
    happy: [
      "Your joy is contagious and brightens the world! ✨",
      "Happiness looks beautiful on you! 🌟",
      "You radiate positive energy everywhere you go! 🌈",
      "Your smile has the power to change someone's day! 😊",
      "Joy is your natural state of being! 🌻"
    ],
    sad: [
      "It's okay to feel sad. You're processing and healing. 💙",
      "Your emotions are valid. Be gentle with yourself. 🤗",
      "This feeling will pass. You are resilient. 🌧️",
      "Sadness is temporary, but your strength is permanent. 💪",
      "Allow yourself to feel. Healing comes in waves. 🌊"
    ],
    angry: [
      "Your anger shows you care deeply about something. 🔥",
      "Channel this energy into positive change. 💪",
      "You have the power to transform frustration into action. ⚡",
      "Your passion can move mountains when directed well. 🏔️",
      "Strong emotions mean you have a strong heart. ❤️"
    ],
    anxious: [
      "You are safe in this moment. Breathe deeply. 🌊",
      "Anxiety is temporary. Your peace is permanent. 🕊️",
      "You've overcome challenges before. You can do this. 💪",
      "Focus on what you can control right now. 🎯",
      "Your worried thoughts are not facts. You are okay. 🌸"
    ],
    loved: [
      "You are worthy of all the love you receive. 💖",
      "Love surrounds you in countless ways every day. 🌹",
      "You deserve love, kindness, and happiness. ✨",
      "Your heart is full and your spirit is bright. 💝",
      "Love flows through you and touches everyone around you. 🌟"
    ],
    lonely: [
      "Connection is always possible. You are not alone. 🤝",
      "Your presence matters more than you know. 🌟",
      "Solitude can be healing. You are complete on your own. 🌙",
      "Someone, somewhere, needs exactly what you offer. 💫",
      "You belong here. You are part of something bigger. 🌍"
    ],
    calm: [
      "Peace flows through you like a gentle stream. 🌊",
      "You are centered, grounded, and at ease. 🌿",
      "Calmness is your superpower in a chaotic world. 🧘",
      "You breathe in peace and exhale stress. 💚",
      "Your inner peace radiates outward to others. ✨"
    ]
  };

  const loadingTexts = [
    "Everyone faces problems…",
    "But not everyone finds solutions.",
    "Some get stuck in endless struggles…",
    "Some feel lost in darkness…",
    "Here, you are not alone.",
    "Healing starts now."
  ];

  const problems = [
    { name: "Loneliness", desc: "Find connection & belonging through group support." },
    { name: "Depression", desc: "Professional guidance for mental health recovery." },
    { name: "Love Failure", desc: "Heal from heartbreak with compassionate support." },
    { name: "Betrayal", desc: "Process trust issues with expert counselors." },
    { name: "Insecurities", desc: "Build confidence through personalized therapy." },
    { name: "Procrastination", desc: "Develop productivity with behavioral coaching." },
    { name: "Stress", desc: "Learn stress management through proven techniques." },
    { name: "Anxiety", desc: "Overcome anxiety with professional treatment." },
    { name: "Family Issues", desc: "Resolve conflicts through family therapy sessions." },
    { name: "Relationship Issues", desc: "Strengthen bonds with relationship counseling." },
    { name: "Marital Issues", desc: "Rebuild marriages through couples therapy." },
    { name: "Teenage Struggles", desc: "Navigate adolescence with teen specialists." },
    { name: "Low Confidence", desc: "Boost self-esteem through confidence building." },
    { name: "Workplace Stress", desc: "Manage career pressures with expert advice." },
    { name: "Emotional Abuse", desc: "Recover from trauma with safe support." },
    { name: "Burnout", desc: "Restore balance through wellness programs." }
  ];

  const affirmations = [
    "You are stronger than you think",
    "Your mental health matters",
    "Every step forward counts",
    "You deserve peace and happiness",
    "Healing is a journey, not a destination"
  ];

  useEffect(() => {
    if (!loadingComplete) {
      const timer = setTimeout(() => {
        setShowText(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [loadingComplete]);

  useEffect(() => {
    if (showText && currentTextIndex < loadingTexts.length) {
      const timer = setTimeout(() => {
        if (currentTextIndex === loadingTexts.length - 1) {
          setTimeout(() => {
            setLoadingComplete(true);
          }, 2000);
        }
        setCurrentTextIndex(prev => prev + 1);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [showText, currentTextIndex, loadingTexts.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAffirmation(prev => (prev + 1) % moodAffirmations[currentMood].length);
    }, 4000);

    return () => clearInterval(interval);
  }, [currentMood]);

  // Apply mood theme to CSS variables
  useEffect(() => {
    const mood = moods[currentMood];
    const root = document.documentElement;
    
    root.style.setProperty('--mood-primary', mood.colors.primary);
    root.style.setProperty('--mood-secondary', mood.colors.secondary);
    root.style.setProperty('--mood-background', mood.colors.background);
    root.style.setProperty('--mood-text', mood.colors.text);
    root.style.setProperty('--mood-animation', mood.animation);
  }, [currentMood]);

  const handleMoodChange = (mood) => {
    setCurrentMood(mood);
    setCurrentAffirmation(0);
    setShowMoodSelector(false);
    
    // Add smooth transition effect
    document.body.classList.add('mood-transitioning');
    setTimeout(() => {
      document.body.classList.remove('mood-transitioning');
    }, 800);
  };

  const toggleMusic = () => {
    setMusicEnabled(!musicEnabled);
    // Music toggle logic would go here
  };

  if (!loadingComplete) {
    return (
      <div className="loading-screen">
        <div className="particles"></div>
        <div className="wave-animation"></div>
        <div className="loading-content">
          <div className="logo-container">
            <div className="logo">❤️</div>
          </div>
          <div className="text-container">
            {showText && loadingTexts.slice(0, currentTextIndex + 1).map((text, index) => (
              <p key={index} className={`loading-text ${index === currentTextIndex ? 'current' : 'previous'} ${index === loadingTexts.length - 1 ? 'final-text' : ''}`}>
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Your Mental Well-being Matters</h1>
          <p className="hero-subtitle">A safe space to heal, share, and grow together.</p>
            
          <div className="cta-buttons">
            <button className="cta-btn primary"  onClick={() => navigate("/Login")}>Get Counselling</button>
            <button className="cta-btn secondary">Join as Listener</button>
            <button className="cta-btn tertiary">Register as Advisor</button>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="problems-section">
        <div className="container">
          <h2 className="section-title">Problems We Help You Overcome</h2>
          <div className="problems-grid">
            {problems.map((problem, index) => (
              <div key={index} className="problem-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="card-inner">
                  <div className="card-front">
                    <h3>{problem.name}</h3>
                  </div>
                  <div className="card-back">
                    <p>{problem.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counselling Options */}
      <section className="counselling-section">
        <div className="container">
          <h2 className="section-title">Choose Your Way of Healing</h2>
          <div className="counselling-grid">
            <div className="counselling-card">
              <div className="card-icon">💬</div>
              <h3>Private Counselling</h3>
              <p>One-to-One Chat Sessions</p>
            </div>
            <div className="counselling-card">
              <div className="card-icon">👥</div>
              <h3>Group Counselling</h3>
              <p>Anonymous Chat Rooms</p>
            </div>
            <div className="counselling-card">
              <div className="card-icon">🩺</div>
              <h3>Consult a Psychologist</h3>
              <p>Book Professional Sessions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="join-section">
        <div className="container">
          <h2 className="section-title">Be Part of the Solution</h2>
          <div className="join-grid">
            <div className="join-card">
              <div className="avatar-card">👂</div>
              <h3>Listener</h3>
              <p className="join-desc">Help others by listening empathetically</p>
            </div>
            <div className="join-card">
              <div className="avatar-card">🤝</div>
              <h3>Advisor</h3>
              <p className="join-desc">Share your experience to guide others</p>
            </div>
            <div className="join-card">
              <div className="avatar-card">👨‍⚕️</div>
              <h3>Professional</h3>
              <p className="join-desc">Provide expert psychological support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="trust-section">
        <div className="wave-bg"></div>
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="trust-features">
            <div className="trust-item">
              <div className="trust-icon">🔒</div>
              <h3>100% Anonymous Option</h3>
            </div>
            <div className="trust-item">
              <div className="trust-icon">🛡️</div>
              <h3>Safe & Secure Conversations</h3>
            </div>
            <div className="trust-item">
              <div className="trust-icon">👨‍⚕️</div>
              <h3>Access to Experts</h3>
            </div>
            <div className="trust-item">
              <div className="trust-icon">📝</div>
              <h3>Daily Journals & To-Do Tracker</h3>
            </div>
            <div className="trust-item">
              <div className="trust-icon">❤️</div>
              <h3>Community that Cares</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Features */}
      <section className="bonus-section">
        <div className="container">
          <h2 className="section-title">Bonus Features for Your Wellness</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>To-Do List & Calendar</h3>
              <p>Organize your healing journey with smart scheduling</p>
              <div className="mini-calendar">
                <div className="calendar-preview">
                  <div className="calendar-day active">15</div>
                  <div className="calendar-day">16</div>
                  <div className="calendar-day">17</div>
                </div>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Daily Affirmations</h3>
              <p>Start each day with motivational quotes and positivity</p>
              <div className="affirmation-display">
                <p className="typing-animation">{moodAffirmations[currentMood][currentAffirmation]}</p>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧘</div>
              <h3>Yoga & Meditation Tips</h3>
              <p>Guided practices for mindfulness and inner peace</p>
              <div className="meditation-visual">
                <div className="breathing-circle"></div>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Mood Tracker</h3>
              <p>Track your emotional patterns with intelligent insights</p>
              <div className="mood-tracker">
                <div className="progress-ring">
                  <svg className="progress-svg" width="60" height="60">
                    <circle className="progress-circle" cx="30" cy="30" r="25"></circle>
                  </svg>
                  <span className="progress-text">75%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mood-based Daily Quote Section */}
      <section className="daily-quote-section">
        <div className="container">
          <div className="quote-card">
            <div className="quote-icon">{moods[currentMood].emoji}</div>
            <blockquote className="daily-quote">
              {moods[currentMood].quote}
            </blockquote>
            <div className="quote-attribution">Today's {moods[currentMood].name} Inspiration</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;