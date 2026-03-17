import React, { useState, useRef } from "react";

const EmotionWheel = () => {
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

  const segment = 360 / emotionsWheel.length;
  const palette = [
    "#FFE082", "#FFCC80", "#FFAB91", "#F48FB1",
    "#CE93D8", "#9FA8DA", "#90CAF9", "#80DEEA",
  ];
  const wheelRef = useRef(null);

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [counts, setCounts] = useState({ happy: 0, sad: 0, angry: 0, surprise: 0 });
  const [showPopup, setShowPopup] = useState(false);
  const [showCards, setShowCards] = useState(false);

  const wheelBg = `conic-gradient(${emotionsWheel
    .map((_, i) => {
      const start = i * segment;
      const end = (i + 1) * segment;
      const c = palette[i % palette.length];
      return `${c} ${start}deg ${end}deg`;
    }).join(",")})`;

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setShowPopup(false);
    setShowCards(false);

    const n = emotionsWheel.length;
    const angle = 360 / n;

    const targetIndex = Math.floor(Math.random() * n);
    const targetAngle = targetIndex * angle;

    const current = ((rotation % 360) + 360) % 360;
    const desired = (360 - targetAngle) % 360;

    const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360;
    const delta = fullSpins + desired - current;
    const finalDeg = rotation + delta;

    setRotation(finalDeg);

    const onTransitionEnd = (ev) => {
      if (ev && ev.propertyName !== "transform") return;
      if (wheelRef.current) wheelRef.current.removeEventListener("transitionend", onTransitionEnd);

      const normalizedRotation = ((finalDeg % 360) + 360) % 360;
      const index = Math.floor(((360 - normalizedRotation + angle / 2) % 360) / angle);
      const chosen = emotionsWheel[index];

      setSelectedEmotion(chosen);
      setCounts(prev => ({ ...prev, [chosen.category]: (prev[chosen.category] || 0) + 1 }));
      setShowPopup(true);
      setShowCards(true);
      setTimeout(() => setShowCards(false), 2500);
      setSpinning(false);
    };

    if (wheelRef.current) {
      wheelRef.current.addEventListener("transitionend", onTransitionEnd);
    } else {
      setTimeout(() => {
        const chosen = emotionsWheel[targetIndex];
        setSelectedEmotion(chosen);
        setCounts(prev => ({ ...prev, [chosen.category]: (prev[chosen.category] || 0) + 1 }));
        setShowPopup(true);
        setShowCards(true);
        setTimeout(() => setShowCards(false), 2500);
        setSpinning(false);
      }, 4800);
    }
  };

  const closePopup = () => {
    setShowPopup(false);
    setShowCards(false);
    setSelectedEmotion(null);
  };

  return (
    <section className="emotion-wheel-section">
      <h2 className="section-title">Click to Feel 🎡</h2>

      <div className={`falling-cards ${showCards ? "active" : ""}`} aria-hidden={!showCards}>
        {[...Array(36)].map((_, i) => (
          <div
            className="fc-card"
            key={i}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 1.5}s`,
              animationDuration: `${3 + Math.random() * 3.5}s`,
              transform: `rotate(${Math.random() * 30 - 15}deg)`
            }}
          >
            🃏
          </div>
        ))}
      </div>

      <div className="wheel-wrapper">
        <div className="pointer" />
        <div
          ref={wheelRef}
          className="wheel"
          style={{ transform: `rotate(${rotation}deg)`, background: wheelBg }}
        >
          {emotionsWheel.map((e, i) => (
            <div
              key={i}
              className="slice-label"
              style={{ "--rotate": `${i * segment}deg` }}
              title={e.description}
            >
              <span className="emoji">{e.emoji}</span>
            </div>
          ))}

          <button className="spin-btn" onClick={spinWheel} disabled={spinning}>
            {spinning ? "Spinning…" : "Spin 🎯"}
          </button>
        </div>
      </div>

      {selectedEmotion && (
        <div className={`result-popup ${showPopup ? "active" : ""}`} role="dialog" aria-modal="true">
          <button className="close-btn" aria-label="Close result" onClick={closePopup}>✖</button>
          <div className="big-emoji">{selectedEmotion.emoji}</div>
          <p className="description">{selectedEmotion.description}</p>
          <p className="category">Category: {selectedEmotion.category}</p>
        </div>
      )}

      <div className="counters">
        <div className="counter-item">😊 <strong>{counts.happy}</strong><span>Happy</span></div>
        <div className="counter-item">😢 <strong>{counts.sad}</strong><span>Sad</span></div>
        <div className="counter-item">😡 <strong>{counts.angry}</strong><span>Angry</span></div>
        <div className="counter-item">😲 <strong>{counts.surprise}</strong><span>Surprise</span></div>
      </div>
    </section>
  );
};

export default EmotionWheel;
