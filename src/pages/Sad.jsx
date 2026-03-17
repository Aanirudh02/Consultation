/* eslint-disable no-unused-vars */
 
  
import React, { useState, useEffect, useRef } from 'react';
import './Sad.css';
import audSound from "../assets/audio/aud.mp3"; 
import spin from "../assets/audio/spin1.mp3";


const Sad = () => {
  const [loading, setLoading] = useState(true);
  const [currentTheme, setCurrentTheme] = useState('default');
  const [showCryWall, setShowCryWall] = useState(false);
  const [cryMessages, setCryMessages] = useState([
    "I smile at work but cry in the parking lot",
    "Sometimes I feel like I'm drowning in plain sight", 
    "Everyone thinks I'm strong, but I'm barely holding on",
    "I have 1000 followers but no one to call at 3am",
    "I laugh with friends but feel empty inside"
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [currentSlide, setCurrentSlide] = useState({ section: 'love', index: 0 });
/* ====== WHEEL STATE + LOGIC ====== */

const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [counts, setCounts] = useState({ happy: 0, sad: 0, angry: 0, surprise: 0 });
  const [showPopup, setShowPopup] = useState(false);
  const [showCards, setShowCards] = useState(false);

  
const emotionsWheel = [
  { emoji: "😊", description: "Warm, light and grateful.", category: "happy" },
  { emoji: "😢", description: "A soft ache that needs space.", category: "sad" },
  { emoji: "😡", description: "Heat behind the ribs, wanting change.", category: "angry" },
  { emoji: "😲", description: "Shock and awe, life’s curveball.", category: "surprise" },
  { emoji: "🙂", description: "Quiet contentment.", category: "happy" },
  { emoji: "😭", description: "Letting it all out.", category: "sad" },
  { emoji: "🤬", description: "Fury with sharp edges.", category: "angry" },
  { emoji: "🤯", description: "Mind blown.", category: "surprise" },
];

  const wheelRef = useRef(null);
  const segment = 360 / emotionsWheel.length;
  const palette = [
    "#FFE082", "#FFCC80", "#FFAB91", "#F48FB1",
    "#CE93D8", "#9FA8DA", "#90CAF9", "#80DEEA"
  ];


  const launchFallingCards = () => {
  const container = document.body;
  const cardTypes = ['ace', 'king', 'queen', 'jack', 'joker'];
  const cardSizes = ['small', 'medium', 'large'];
  const cardColors = [
    'linear-gradient(145deg, #ff6b6b, #ee5a24)',
    'linear-gradient(145deg, #4ecdc4, #44a08d)', 
    'linear-gradient(145deg, #a55eea, #8b5cf6)',
    'linear-gradient(145deg, #feca57, #ff9ff3)',
    'linear-gradient(145deg, #2d3748, #4a5568)',
    'linear-gradient(145deg, #48cae4, #0077b6)',
    'linear-gradient(145deg, #f72585, #b5179e)'
  ];

  // 🔊 Play audio twice (loop = 2)
  const audio = new Audio(audSound);
  audio.currentTime = 0;
  audio.play().catch(err => console.log("Audio autoplay blocked:", err));
  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    audio.play();
  }, { once: true }); // ensures it plays exactly twice

  for (let i = 0; i < 25; i++) {
    const card = document.createElement("div");
    const randomType = cardTypes[Math.floor(Math.random() * cardTypes.length)];
    const randomSize = cardSizes[Math.floor(Math.random() * cardSizes.length)];
    card.className = `falling-card type-${randomType} ${randomSize}`;

    if (Math.random() > 0.7) card.className += " glow";

    card.style.left = Math.random() * window.innerWidth + "px";
    card.style.background = cardColors[Math.floor(Math.random() * cardColors.length)];

    const fallDuration = 4 + Math.random() * 3;
    const wobbleDuration = 1.5 + Math.random() * 1;
    const driftDuration = 3 + Math.random() * 2;
    const rotateDuration = 2 + Math.random() * 2;
    const pulseDuration = 2.5 + Math.random() * 1.5;

    card.style.animationDuration = `${fallDuration}s, ${wobbleDuration}s, ${driftDuration}s, ${rotateDuration}s, ${pulseDuration}s`;
    card.style.animationDelay = `${Math.random() * 1.5}s, ${Math.random() * 0.5}s, ${Math.random() * 0.8}s, ${Math.random() * 0.3}s, ${Math.random() * 1}s`;

    const initialRotateX = Math.random() * 30 - 15;
    const initialRotateY = Math.random() * 60 - 30;
    const initialRotateZ = Math.random() * 40 - 20;
    card.style.transform = `rotateX(${initialRotateX}deg) rotateY(${initialRotateY}deg) rotateZ(${initialRotateZ}deg)`;

    container.appendChild(card);

    setTimeout(() => {
      if (card.parentNode) card.remove();
    }, (fallDuration + 1) * 1000);
  }
};
const wheelBg = `conic-gradient(${emotionsWheel
  .map((_, i) => {
    const start = i * segment;
    const end = (i + 1) * segment;
    const c = palette[i % palette.length];
    return `${c} ${start}deg ${end}deg`;
  })
  .join(",")})`;

  const POPUP_DELAY_MS = 1000;

  const spinWheel = () => {
  if (spinning) return;

  // Reset UI state before spin
  setSpinning(true);
  setShowPopup(false);
  setSelectedEmotion(null);
  setShowCards(false);

  const n = emotionsWheel.length;
  const angle = 360 / n;

  // 🎯 Pick a random slice + small offset so we don't always land dead center
  const targetIndex = Math.floor(Math.random() * n);
  const randomOffset = (Math.random() - 0.5) * angle * 0.8; // ±40% of slice
  const targetAngle = targetIndex * angle + randomOffset;

  // Current rotation normalized
  const current = ((rotation % 360) + 360) % 360;
  // Desired so that targetAngle ends up at 12 o’clock
  const desired = (360 - targetAngle) % 360;

  // Add full spins for drama
  const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360; // 5–7 spins
  const delta = fullSpins + desired - current;
  const finalDeg = rotation + delta;

  setRotation(finalDeg);

  const onEnd = (ev) => {
  if (ev && ev.propertyName !== "transform") return;
  wheelRef.current?.removeEventListener("transitionend", onEnd);

  // Normalize final position
  const normalized = ((finalDeg % 360) + 360) % 360;
  const pointerAngle = (360 - normalized) % 360;
  const pos = pointerAngle / angle; // fractional slice index

  // ✅ Fixed index calc
  let index = Math.floor((pos + 0.0001)) % n;

  const chosen = emotionsWheel[index];

  setTimeout(() => {
    setSelectedEmotion(chosen);
    setCounts((p) => ({
      ...p,
      [chosen.category]: (p[chosen.category] || 0) + 1,
    }));
    setShowPopup(true);

    launchFallingCards();

    setTimeout(() => setShowCards(false), 2500);
    setSpinning(false);
  }, POPUP_DELAY_MS);
};


  if (wheelRef.current) {
    wheelRef.current.addEventListener("transitionend", onEnd);
  } else {
    // fallback if transitionend not fired
    setTimeout(onEnd, 4800 + POPUP_DELAY_MS);
  }
};



  const closePopup = () => {
    setShowPopup(false);
    setShowCards(false);
    setSelectedEmotion(null);
  };

  
  const problemSections = {
    love: {
      title: "Love Failure",
      slides: [
        { text: "Love may feel like a joke when it leaves you broken.", theme: "neutral" },
        { text: "But love is a deep feeling that shows true concern.", theme: "pink" },
        { text: "The affection, the moments, the time—they mattered.", theme: "nature" },
        { text: "Then suddenly, they're gone… leaving only emptiness.", theme: "dark" }
      ]
    },
    family: {
      title: "Family Problems", 
      slides: [
        { text: "Home is supposed to be safe, but sometimes it feels heavy.", theme: "neutral" },
        { text: "Arguments echo louder than love.", theme: "dark" },
        { text: "You long for peace at the dinner table.", theme: "warm" },
        { text: "Yet silence replaces the laughter you remember.", theme: "cold" }
      ]
    },
    betrayal: {
      title: "Betrayal",
      slides: [
        { text: "Trust is fragile, like glass.", theme: "glass" },
        { text: "You gave your heart thinking it was safe.", theme: "heart" },
        { text: "But lies cut deeper than knives.", theme: "sharp" },
        { text: "The reflection you trusted is now shattered.", theme: "broken" }
      ]
    },
    loneliness: {
      title: "Loneliness",
      slides: [
        { text: "Crowds surround you, yet you feel invisible.", theme: "crowd" },
        { text: "Smiles pass by, but none truly see you.", theme: "passing" },
        { text: "Nights are longer when no one asks if you're okay.", theme: "night" },
        { text: "Even your shadow feels distant.", theme: "shadow" }
      ]
    },
    anxiety: {
      title: "Anxiety",
      slides: [
        { text: "Your heart races when nothing's chasing you.", theme: "racing" },
        { text: "Even small tasks feel like mountains.", theme: "mountain" },
        { text: "Breathing feels heavy, time feels tight.", theme: "heavy" },
        { text: "The weight of fear sits silently on your chest.", theme: "weight" }
      ]
    }
  };

  const beforeAfterPairs = [
    { before: "Smiling at work", after: "crying alone" },
    { before: "Laughing with friends", after: "lying awake at 3 AM" },
    { before: "Posting happy photos", after: "deleting draft messages" },
    { before: "Saying 'I'm fine'", after: "screaming inside" }
  ];

  

  const mirrorQuotes = [
    "What do you see?",
    "Do you see the pain behind the smile?", 
    "Can you see the storm in calm eyes?",
    "Do you recognize the warrior behind the wounds?",
    "What story do your tears tell?"
  ];

  useEffect(() => {
    // Loading sequence
    const timer = setTimeout(() => setLoading(false), 8000);
    
    // Easter egg listener
    const handleKeyPress = (e) => {
      if (e.target.value && e.target.value.toLowerCase().includes('cry')) {
        setCurrentTheme('rain');
        setTimeout(() => setCurrentTheme('default'), 3000);
      }
    };
    
    document.addEventListener('input', handleKeyPress);
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener('input', handleKeyPress);
    };
  }, []);

  const nextSlide = (section) => {
    const maxIndex = problemSections[section].slides.length - 1;
    setCurrentSlide(prev => ({
      section: section,
      index: prev.section === section && prev.index < maxIndex ? prev.index + 1 : 0
    }));
  };

  const addCryMessage = () => {
    if (newMessage.trim() && newMessage.length <= 100) {
      setCryMessages(prev => [...prev, newMessage.trim()]);
      setNewMessage('');
    }
  };

  const setMoodTheme = (theme) => {
    setCurrentTheme(theme);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="sun"></div>
        <div className="trees">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="tree" style={{ left: `${20 + i * 15}%` }}></div>
          ))}
        </div>
        <div className="flowers">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flower" style={{ 
              left: `${10 + i * 10}%`, 
              bottom: `${Math.random() * 20 + 10}%` 
            }}></div>
          ))}
        </div>
        <div className="particles"></div>
        <div className="loading-text">
          <p className="fade-in-1">Life is full of surprises and miracles...</p>
          <p className="fade-in-2">...but sometimes we get stuck in hard times.</p>
          <p className="fade-in-3">Hard times feel slower than the easy ones.</p>
        </div>
        <div className="tear-drop"></div>
      </div>
    );
  }

  return (
    <div className={`app ${currentTheme}`}>
      {/* Mystery First Section */}
      <section className="mystery-section">
        <div className="foggy-background"></div>
        <div className="fireflies">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="firefly" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}></div>
          ))}
        </div>
        <div className="mystery-text">
          <p className="breeze-text delay-1">People see your happy face. But happiness sometimes blows away like a breeze.</p>
          <p className="breeze-text delay-2">You keep smiling in public, hiding a storm inside.</p>
          <p className="breeze-text delay-3">The world moves fast, but your pain feels endless and slow.</p>
          <p className="breeze-text delay-4">Behind every strong person, there's an untold story of struggle.</p>
        </div>
      </section>

      {/* Problem Sliders Section */}
      <section className="problems-section">
        <h2 className="section-title">The Weight We Carry</h2>
        <div className="problems-grid">
          {Object.entries(problemSections).map(([key, section]) => (
            <div key={key} className="problem-card" onClick={() => nextSlide(key)}>
              <h3>{section.title}</h3>
              <div className={`slide-content theme-${section.slides[currentSlide.section === key ? currentSlide.index : 0].theme}`}>
                <p>{section.slides[currentSlide.section === key ? currentSlide.index : 0].text}</p>
                <div className="slide-indicator">
                  {section.slides.map((_, i) => (
                    <span key={i} className={i === (currentSlide.section === key ? currentSlide.index : 0) ? 'active' : ''}></span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before/After Stories */}
      <section className="before-after-section">
        <h2 className="section-title">Two Faces of Reality</h2>
        <div className="before-after-grid">
          {beforeAfterPairs.map((pair, i) => (
            <div key={i} className="before-after-card">
              <div className="before">{pair.before}</div>
              <div className="arrow">→</div>
              <div className="after">{pair.after}</div>
            </div>
          ))}
        </div>
        <div className="floating-quotes">
          <p className="quote fade-in">"She had thousands of followers, but not a single listener."</p>
          <p className="quote fade-in delay">"Some are too tired to cry anymore."</p>
        </div>
      </section>

      {/* Mood Enhancer Widget */}
      <section className="mood-section">
        <h2 className="section-title">Set Your Mood</h2>
        <div className="mood-controls">
          <button onClick={() => setMoodTheme('rain')} className="mood-btn rain-btn">
            🌧️ Rain
          </button>
          <button onClick={() => setMoodTheme('piano')} className="mood-btn piano-btn">
            🎹 Piano
          </button>
          <button onClick={() => setMoodTheme('default')} className="mood-btn silence-btn">
            🔇 Silence
          </button>
        </div>
      </section>

      {/* Cry Wall */}
      <section className="cry-wall-section">
        <h2 className="section-title">Anonymous Whispers</h2>
        <button 
          className="toggle-cry-wall" 
          onClick={() => setShowCryWall(!showCryWall)}
        >
          {showCryWall ? 'Hide' : 'Show'} Cry Wall
        </button>
        
        {showCryWall && (
          <div className="cry-wall">
            <div className="message-input">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Share your pain anonymously... (100 chars max)"
                maxLength="100"
              />
              <button onClick={addCryMessage}>Send</button>
            </div>
            <div className="messages-container">
              {cryMessages.map((message, i) => (
                <div key={i} className="message-bubble" style={{
                  animationDelay: `${i * 0.5}s`,
                  left: `${Math.random() * 80}%`,
                  top: `${Math.random() * 60 + 20}%`
                }}>
                  {message}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      {/* Emotion Wheel Section */  }
    <section className="emotion-wheel-section">
  <h2 className="section-title">Click to Feel 🎡</h2>

  <div className="wheel-wrapper">
    <div className="pointer"></div>

    <div
      className="wheel"
      ref={wheelRef}
      style={{ background: wheelBg, transform: `rotate(${rotation}deg)` }}
    >
      {emotionsWheel.map((e, i) => (
        <div key={i} className="slice-label" style={{ transform: `rotate(${i * segment}deg)` }}>
          <span className="emoji" style={{ transform: `translateY(-200px) rotate(-${i * segment}deg)` }}>
            {e.emoji}
          </span>
        </div>
      ))}

      <button className="spin-btn" onClick={spinWheel} disabled={spinning}>Spin</button>
    </div>
  </div>

  {/* Confetti layer goes over the whole section */}
  <div className={`falling-cards ${showCards ? "active" : ""}`} aria-hidden="true">
    {showCards &&
      Array.from({ length: 36 }).map((_, i) => {
        const w = 10 + Math.floor(Math.random() * 10);
        const h = 5 + Math.floor(Math.random() * 7);
        const left = Math.random() * 100;
        const dur = 1400 + Math.random() * 1600;
        const delay = Math.random() * 150;
        const colors = ["#FFD54F","#4FC3F7","#FF8A65","#AED581","#BA68C8","#FFF176","#90CAF9","#FFCC80"];
        return (
          <span
            key={i}
            className="fc-card"
            style={{
              left: `${left}%`,
              width: `${w}px`,
              height: `${h}px`,
              background: colors[i % colors.length],
              animationDuration: `${dur}ms`,
              animationDelay: `${delay}ms`,
              borderRadius: "2px"
            }}
          />
        );
      })}
  </div>

  {/* Popup is here, outside the wheel, so it never rotates */}
  {selectedEmotion && (
    <div className={`result-popup ${showPopup ? "active" : ""}`} role="dialog" aria-modal="true">
      <button className="close-btn" onClick={closePopup} aria-label="Close">✖</button>
      <div className="big-emoji">{selectedEmotion.emoji}</div>
      <p className="description">{selectedEmotion.description}</p>
      <p className="category">{selectedEmotion.category}</p>
    </div>
  )}

  <div className="counters">
    <div className="counter-item">😊 <strong>{counts.happy}</strong><span>Happy</span></div>
    <div className="counter-item">😢 <strong>{counts.sad}</strong><span>Sad</span></div>
    <div className="counter-item">😡 <strong>{counts.angry}</strong><span>Angry</span></div>
    <div className="counter-item">😲 <strong>{counts.surprise}</strong><span>Surprise</span></div>
  </div>
</section>


      {/* Mirror of Truth Section */}

      {/* Mirror of Truth */}
      <section className="mirror-section">
        <h2 className="section-title">Mirror of Truth</h2>
        <div className="mirror">
          <div className="mirror-text">
            {mirrorQuotes.map((quote, i) => (
              <p key={i} className="mirror-quote">{quote}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Hope Section */}
      <section className="hope-section">
        <div className="sunrise"></div>
        <div className="healing-hearts">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="healing-heart" style={{ 
              left: `${20 + i * 15}%`,
              animationDelay: `${i * 0.5}s`
            }}>💔→❤️</div>
          ))}
        </div>
        <div className="hope-content">
          <h2>From Darkness to Light</h2>
          <p>One listener can save a life.</p>
          <div className="hope-actions">
            <button className="cta-btn primary" onClick={() => setShowCryWall(true)}>
              Share Your Pain
            </button>
            <button className="cta-btn secondary">
              Be a Listener
            </button>
          </div>
        </div>
      </section>

      {/* Ambient Effects */}
      {currentTheme === 'rain' && (
        <div className="rain-overlay">
          {[...Array(100)].map((_, i) => (
            <div key={i} className="raindrop" style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 1 + 0.5}s`,
              animationDelay: `${Math.random() * 2}s`
            }}></div>
          ))}
        </div>
      )}

      {currentTheme === 'piano' && (
        <div className="piano-notes">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="note" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}>♪</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sad; 