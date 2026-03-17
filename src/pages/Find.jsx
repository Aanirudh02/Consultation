 import React, { useState, createContext, useContext, useEffect, useReducer, useRef, useMemo, useCallback, memo } from 'react';
import RomanticBg from '../assets/roman.jpg';
import ButterflyBg from '../assets/park.jpg';
import SnowBg from '../assets/snow.jpeg';
import WindBg from '../assets/winnd.jpg';
import html2canvas from 'html2canvas';
import './Find.css';
import { FaTwitter,FaWhatsapp,FaInstagram,FaTelegram ,FaFacebook} from 'react-icons/fa';


const GameContext = createContext();

const settingsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_DIFFICULTY':
      return { ...state, difficulty: action.payload };
    case 'SET_SIZE':
      return { ...state, targetSize: action.payload };
    case 'SET_DURATION':
      return { ...state, gameDuration: action.payload };
    case 'SET_CATEGORY':
      return { ...state, categoryFocus: action.payload };
    case 'SET_THEME':
      return { ...state, themeEffect: action.payload };
    case 'TOGGLE_HUD':
      return { ...state, showHUD: !state.showHUD };
    case 'RESET':
      return action.payload;
    default:
      return state;
  }
};

// Scoring Reducer
const scoreReducer = (state, action) => {
  switch (action.type) {
    case 'HIT': {
      const newCombo = state.combo + 1;
      const multiplier = Math.floor(newCombo / 5) + 1;
      return {
        ...state,
        score: state.score + (action.points * multiplier),
        hits: state.hits + 1,
        combo: newCombo,
        categoryScores: {
          ...state.categoryScores,
          [action.category]: (state.categoryScores[action.category] || 0) + (action.points * multiplier)
        }
      };
    }
    case 'MISS':
      return {
        ...state,
        misses: state.misses + 1,
        combo: 0
      };
    case 'RESET':
      return {
        score: 0,
        hits: 0,
        misses: 0,
        combo: 0,
        categoryScores: {}
      };
    default:
      return state;
  }
};

// Theme Effect Components

const SnowEffect = memo(() => {
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    const generateSnowflakes = () => {
      const flakes = [];
      for (let i = 0; i < 50; i++) {
        flakes.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: Math.random() * 3 + 2,
          opacity: Math.random() * 0.6 + 0.4,
          size: Math.random() * 10 + 5
        });
      }
      setSnowflakes(flakes);
    };

    generateSnowflakes();
  }, []);

  return (
    <div className="snow-effect">
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.animationDuration}s`,
            opacity: flake.opacity,
            width: `${flake.size}px`,
            height: `${flake.size}px`
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
});

const WindEffect = memo(() => {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const generateLeaves = () => {
      const leafSymbols = ['🍃', '🌿', '🍂', '🌾'];
      const newLeaves = [];
      for (let i = 0; i < 25; i++) {
        newLeaves.push({
          id: i,
          symbol: leafSymbols[Math.floor(Math.random() * leafSymbols.length)],
          top: Math.random() * 100,
          animationDuration: Math.random() * 4 + 3,
          opacity: Math.random() * 0.7 + 0.3,
          size: Math.random() * 0.5 + 0.8
        });
      }
      setLeaves(newLeaves);
    };

    generateLeaves();
  }, []);

  return (
    <div className="wind-effect">
      {leaves.map(leaf => (
        <div
          key={leaf.id}
          className="wind-leaf"
          style={{
            top: `${leaf.top}%`,
            animationDuration: `${leaf.animationDuration}s`,
            opacity: leaf.opacity,
            fontSize: `${leaf.size}rem`
          }}
        >
          {leaf.symbol}
        </div>
      ))}
    </div>
  );
});

const ButterflyEffect = memo(() => {
  const [butterflies, setButterflies] = useState([]);

  useEffect(() => {
    const generateButterflies = () => {
      const butterflySymbols = ['🦋', '🦋', '🦋'];
      const newButterflies = [];
      for (let i = 0; i < 15; i++) {
        newButterflies.push({
          id: i,
          symbol: butterflySymbols[Math.floor(Math.random() * butterflySymbols.length)],
          left: Math.random() * 100,
          top: Math.random() * 100,
          animationDuration: Math.random() * 6 + 4,
          opacity: Math.random() * 0.8 + 0.4,
          size: Math.random() * 0.5 + 1
        });
      }
      setButterflies(newButterflies);
    };

    generateButterflies();
  }, []);

  return (
    <div className="butterfly-effect">
      {butterflies.map(butterfly => (
        <div
          key={butterfly.id}
          className="butterfly"
          style={{
            left: `${butterfly.left}%`,
            top: `${butterfly.top}%`,
            animationDuration: `${butterfly.animationDuration}s`,
            opacity: butterfly.opacity,
            fontSize: `${butterfly.size}rem`
          }}
        >
          {butterfly.symbol}
        </div>
      ))}
    </div>
  );
});

const RomanticEffect = memo(() => {
  const [romanticElements, setRomanticElements] = useState([]);

  useEffect(() => {
    const generateRomanticElements = () => {
      const romanticSymbols = ['💖', '🌹', '💕', '❤️', '💝', '🥀', '💐'];
      const newElements = [];
      for (let i = 0; i < 20; i++) {
        newElements.push({
          id: i,
          symbol: romanticSymbols[Math.floor(Math.random() * romanticSymbols.length)],
          left: Math.random() * 100,
          animationDuration: Math.random() * 5 + 3,
          opacity: Math.random() * 0.6 + 0.3,
          size: Math.random() * 0.4 + 0.8,
          delay: Math.random() * 2
        });
      }
      setRomanticElements(newElements);
    };

    generateRomanticElements();
  }, []);

  return (
    <div className="romantic-effect">
      {romanticElements.map(element => (
        <div
          key={element.id}
          className="romantic-element"
          style={{
            left: `${element.left}%`,
            animationDuration: `${element.animationDuration}s`,
            animationDelay: `${element.delay}s`,
            opacity: element.opacity,
            fontSize: `${element.size}rem`
          }}
        >
          {element.symbol}
        </div>
      ))}
    </div>
  );
});

// Floating Score Component
const FloatingScore = memo(({ x, y, points, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(onRemove, 1000);
    return () => clearTimeout(timer);
  }, [onRemove]);

  return (
    <div 
      className="floating-score"
      style={{ left: x, top: y }}
    >
      +{points}
    </div>
  );
});

// Circle Component
const Circle = memo(({ circle, onCircleClick, targetSize }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const handleClick = useCallback((e) => {
    e.preventDefault();
    onCircleClick(circle, e.clientX, e.clientY);
  }, [circle, onCircleClick]);

  const sizeClass = targetSize === 'small' ? 'circle-small' : 
                   targetSize === 'large' ? 'circle-large' : 'circle-medium';

  return (
    <div
      className={`circle ${sizeClass} ${circle.isBurst ? 'burst' : ''} ${isHovered ? 'wobble' : ''}`}
      style={{
        left: `${circle.position.x}%`,
        top: `${circle.position.y}%`,
        backgroundColor: circle.color
      }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {circle.emoji && (
        <span className="emoji">{circle.emoji}</span>
      )}
    </div>
  );
});

// Main Game Component
const Find = () => {
  const initialSettings = {
    difficulty: 'medium',
    targetSize: 'medium',
    gameDuration: 60,
    categoryFocus: 'happy',
    themeEffect: 'none',
    showHUD: true
  };

  const [settings, dispatchSettings] = useReducer(settingsReducer, initialSettings);

  // Background style depends on current themeEffect in settings
  let backgroundStyle;
  switch (settings.themeEffect) {
    case 'romantic':
      backgroundStyle = { backgroundImage: `url(${RomanticBg})` };
      break;
    case 'butterfly':
      backgroundStyle = { backgroundImage: `url(${ButterflyBg})` };
      break;
    case 'snow':
      backgroundStyle = { backgroundImage: `url(${SnowBg})` };
      break;
    case 'wind':
      backgroundStyle = { backgroundImage: `url(${WindBg})` };
      break;
    default:
      backgroundStyle = { backgroundColor: '#59948f' }; // default color for "none"
  }

  const [gameState, setGameState] = useState('start'); // start, playing, ended
  const [circles, setCircles] = useState([]);
  const [scoreState, dispatchScore] = useReducer(scoreReducer, {
    score: 0,
    hits: 0,
    misses: 0,
    combo: 0,
    categoryScores: {}
  });
  const [timeLeft, setTimeLeft] = useState(60);
  const [floatingScores, setFloatingScores] = useState([]);
  const [particles, setParticles] = useState([]);

  const gameAreaRef = useRef(null);
  const timerRef = useRef(null);
  const spawnTimerRef = useRef(null);
  const audioContextRef = useRef(null);

  const emojiCategories = useMemo(() => ({
    happy: { emojis: ['😊', '😄', '😁', '🤗', '😃', '🥳', '😍', '🤩'], color: '#FFD700', points: 10 },
    sad: { emojis: ['😢', '😭', '😞', '😔', '😟', '😿', '💔', '😩'], color: '#4682B4', points: 5 },
    angry: { emojis: ['😠', '😡', '🤬', '👿', '💢', '😤', '🔥', '⚡'], color: '#DC143C', points: 8 },
    surprise: { emojis: ['😱', '😵', '🤯', '😲', '😳', '🙀', '💥', '⭐'], color: '#800080', points: 12 }
  }), []);

  const spawnConfig = useMemo(() => ({
    easy: { interval: 2000, maxCircles: 3 },
    medium: { interval: 1500, maxCircles: 5 },
    hard: { interval: 1000, maxCircles: 7 }
  }), []);

  const playSound = useCallback((frequency, duration = 100) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration / 1000);
    
    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration / 1000);
  }, []);

  const getRandomPosition = useCallback(() => ({
    x: Math.random() * 85 + 5,
    y: Math.random() * 75 + 10
  }), []);

  const spawnCircle = useCallback(() => {
    if (circles.length >= spawnConfig[settings.difficulty].maxCircles) return;

    const categories = Object.keys(emojiCategories);
    const focusCategory = settings.categoryFocus;
    
    const selectedCategory = Math.random() < 0.6 ? 
      focusCategory : 
      categories[Math.floor(Math.random() * categories.length)];
    
    const categoryData = emojiCategories[selectedCategory];
    const emoji = categoryData.emojis[Math.floor(Math.random() * categoryData.emojis.length)];
    
    const newCircle = {
      id: Date.now() + Math.random(),
      category: selectedCategory,
      emoji: emoji,
      color: categoryData.color,
      position: getRandomPosition(),
      isBurst: false,
      spawnTime: Date.now()
    };

    setCircles(prev => [...prev, newCircle]);

    setTimeout(() => {
      setCircles(prev => {
        const circle = prev.find(c => c.id === newCircle.id);
        if (circle && !circle.isBurst) {
          dispatchScore({ type: 'MISS' });
          playSound(150, 200);
        }
        return prev.filter(c => c.id !== newCircle.id);
      });
    }, 3000);
  }, [circles.length, spawnConfig, settings.difficulty, settings.categoryFocus, emojiCategories, getRandomPosition, playSound]);

  const handleCircleClick = useCallback((circle, clientX, clientY) => {
    if (circle.isBurst) return;

    const categoryData = emojiCategories[circle.category];
    dispatchScore({ 
      type: 'HIT', 
      points: categoryData.points, 
      category: circle.category 
    });

    playSound(400 + (scoreState.combo * 50), 150);

    const rect = gameAreaRef.current.getBoundingClientRect();
    setFloatingScores(prev => [...prev, {
      id: Date.now(),
      x: clientX - rect.left,
      y: clientY - rect.top,
      points: categoryData.points
    }]);

    const particleCount = 8;
    const newParticles = [];
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: clientX - rect.left,
        y: clientY - rect.top,
        angle: (i * 360) / particleCount,
        color: categoryData.color
      });
    }
    setParticles(prev => [...prev, ...newParticles]);

    setCircles(prev => prev.map(c => 
      c.id === circle.id ? { ...c, isBurst: true } : c
    ));

    setTimeout(() => {
      setCircles(prev => prev.filter(c => c.id !== circle.id));
    }, 500);
  }, [emojiCategories, scoreState.combo, playSound]);

  const removeFloatingScore = useCallback((id) => {
    setFloatingScores(prev => prev.filter(s => s.id !== id));
  }, []);

  const startGame = useCallback(() => {
    setGameState('playing');
    setTimeLeft(settings.gameDuration);
    dispatchScore({ type: 'RESET' });
    setCircles([]);
    setFloatingScores([]);
    setParticles([]);

    spawnTimerRef.current = setInterval(spawnCircle, spawnConfig[settings.difficulty].interval);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('ended');
          clearInterval(timerRef.current);
          clearInterval(spawnTimerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [settings, spawnCircle, spawnConfig]);

  const resetGame = useCallback(() => {
    setGameState('start');
    setCircles([]);
    setFloatingScores([]);
    setParticles([]);
    dispatchScore({ type: 'RESET' });
    clearInterval(timerRef.current);
    clearInterval(spawnTimerRef.current);
  }, []);

  const happinessPercentage = useMemo(() => {
    const totalScore = Object.values(scoreState.categoryScores).reduce((sum, score) => sum + score, 0);
    const happyScore = scoreState.categoryScores.happy || 0;
    return totalScore > 0 ? Math.round((happyScore / totalScore) * 100) : 0;
  }, [scoreState.categoryScores]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearInterval(spawnTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (particles.length > 0) {
      const timer = setTimeout(() => {
        setParticles([]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [particles]);

  const renderThemeEffect = () => {
    if (gameState !== 'playing') return null;
    
    switch (settings.themeEffect) {
      case 'snow':
        return <SnowEffect />;
      case 'wind':
        return <WindEffect />;
      case 'butterfly':
        return <ButterflyEffect />;
      case 'romantic':
        return <RomanticEffect />;
      default:
        return null;
    }
  };

  const contextValue = {
    settings,
    dispatchSettings,
    gameState,
    scoreState,
    startGame,
    resetGame
  };

  return (
    <GameContext.Provider value={contextValue}>
      <div className={`game-container ${settings.categoryFocus}-theme`}>
        {gameState === 'start' && <StartScreen />}
        
        {gameState === 'playing' && (
          <div
            className="game-area"
            style={{
              ...backgroundStyle,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
            ref={gameAreaRef}
          >
            {renderThemeEffect()}
            
            {settings.showHUD && (
              <div className="hud">
                <div className="score">Score: {scoreState.score}</div>

                <div className="timer">
                  <div className="timer-bar">
                    <div
                      className={`timer-fill ${
                        timeLeft > settings.gameDuration * 0.5
                          ? "green"
                          : timeLeft > settings.gameDuration * 0.2
                          ? "yellow"
                          : "red"
                      }`}
                      style={{ width: `${(timeLeft / settings.gameDuration) * 100}%` }}
                    ></div>
                  </div>
                  <span
                    className={
                      timeLeft > settings.gameDuration * 0.5
                        ? "green-text"
                        : timeLeft > settings.gameDuration * 0.2
                        ? "yellow-text"
                        : "red-text"
                    }
                  >
                    {timeLeft}s
                  </span>
                </div>

                <div className="combo">
                  {scoreState.combo > 0 && `Combo: ${scoreState.combo}x`}
                </div>
              </div>
            )}

            {circles.map(circle => (
              <Circle
                key={circle.id}
                circle={circle}
                onCircleClick={handleCircleClick}
                targetSize={settings.targetSize}
              />
            ))}

            {floatingScores.map(floatingScore => (
              <FloatingScore
                key={floatingScore.id}
                x={floatingScore.x}
                y={floatingScore.y}
                points={floatingScore.points}
                onRemove={() => removeFloatingScore(floatingScore.id)}
              />
            ))}

            {particles.map(particle => (
              <div
                key={particle.id}
                className="particle"
                style={{
                  left: particle.x,
                  top: particle.y,
                  backgroundColor: particle.color,
                  transform: `rotate(${particle.angle}deg)`
                }}
              />
            ))}
          </div>
        )}

        {gameState === 'ended' && (
          <EndScreen 
            scoreState={scoreState} 
            happinessPercentage={happinessPercentage}
            settings={settings}
          />
        )}
      </div>
    </GameContext.Provider>
  );
};

// Start Screen Component
const StartScreen = () => {
  const { settings, dispatchSettings, startGame } = useContext(GameContext);

  return (
    <div className="start-screen">
      <div className="start-container">
        <h1 className="game-title">Find Your Day</h1>
        <p className="game-subtitle">Catch the emojis that match your mood!</p>

        <div className="settings-grid">
          <div className="setting-group">
            <label>Difficulty</label>
            <div className="button-group">
              {['easy', 'medium', 'hard'].map(diff => (
                <button
                  key={diff}
                  className={settings.difficulty === diff ? 'active' : ''}
                  onClick={() => dispatchSettings({ type: 'SET_DIFFICULTY', payload: diff })}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>Target Size</label>
            <div className="button-group">
              {['small', 'medium', 'large'].map(size => (
                <button
                  key={size}
                  className={settings.targetSize === size ? 'active' : ''}
                  onClick={() => dispatchSettings({ type: 'SET_SIZE', payload: size })}
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>Duration</label>
            <div className="button-group">
              {[30, 60, 90].map(duration => (
                <button
                  key={duration}
                  className={settings.gameDuration === duration ? 'active' : ''}
                  onClick={() => dispatchSettings({ type: 'SET_DURATION', payload: duration })}
                >
                  {duration}s
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>Mood Focus</label>
            <div className="button-group">
              {['happy', 'sad', 'angry', 'surprise'].map(category => (
                <button
                  key={category}
                  className={settings.categoryFocus === category ? 'active' : ''}
                  onClick={() => dispatchSettings({ type: 'SET_CATEGORY', payload: category })}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>Theme Effect</label>
            <div className="button-group">
              {[
                { value: 'none', label: 'None' },
                { value: 'snow', label: 'Snow ❄️' },
                { value: 'wind', label: 'Wind 🍃' },
                { value: 'butterfly', label: 'Butterfly 🦋' },
                { value: 'romantic', label: 'Romantic 💖' }
              ].map(theme => (
                <button
                  key={theme.value}
                  className={settings.themeEffect === theme.value ? 'active' : ''}
                  onClick={() => dispatchSettings({ type: 'SET_THEME', payload: theme.value })}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.showHUD}
                onChange={() => dispatchSettings({ type: 'TOGGLE_HUD' })}
              />
              Show HUD
            </label>
          </div>
        </div>

        <button className="start-button pulse" onClick={startGame}>
          <span>Start Game</span>
        </button>
      </div>
    </div>
  );
};


const EndScreen = ({ scoreState, happinessPercentage }) => {
  const { resetGame, dispatchSettings } = useContext(GameContext);

  const getFeedbackMessage = (percentage) => {
    if (percentage >= 80) return "You're radiating pure happiness! 🌟";
    if (percentage >= 60) return "Great mood balance! Keep it up! 😊";
    if (percentage >= 40) return "Mixed emotions today - that's perfectly normal! 🤗";
    if (percentage >= 20) return "Seems like a challenging day. Take care of yourself! 💙";
    return "Everyone has tough days. You're stronger than you know! 💪";
  };
const handleShare = async (platform) => {
  const text = `🎮 Game Over!
I just scored ${scoreState.score} points in Find Your Day!
Hits: ${scoreState.hits}, Misses: ${scoreState.misses}
Happiness: ${happinessPercentage}%`;
  try {
    const brightPanel = document.querySelector(".end-screen") || document.body;
    if (!brightPanel) throw new Error("No game result panel found to capture.");
    const originalOpacity = brightPanel.style.opacity;
    const originalBackground = brightPanel.style.backgroundColor;
    brightPanel.style.opacity = "1";
    brightPanel.style.backgroundColor = "#111";
    await new Promise((res) => setTimeout(res, 100));
    const canvas = await html2canvas(brightPanel, {
      backgroundColor: "#111",
      useCORS: true,
      scale: 2,
    });
    brightPanel.style.opacity = originalOpacity;
    brightPanel.style.backgroundColor = originalBackground;
    const dataUrl = canvas.toDataURL("image/png");
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], "game_result.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text: "Check out my game results!" });
    } else {
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "game_result.png";
      link.click();
      if (platform === "twitter") {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
      } else if (platform === "whatsapp") {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
      } else if (platform === "facebook") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(text)}`, "_blank");
      } else if (platform === "telegram") {
        window.open(`https://t.me/share/url?url=${encodeURIComponent(text)}`, "_blank");
      } else if (platform === "instagram") {
        const formData = new FormData();
        formData.append("file", blob);
        formData.append("upload_preset", "ktcvcgar");
        formData.append("folder", "game_result");
        try {
          const res = await fetch("https://api.cloudinary.com/v1_1/dw2zstp9c/upload", { method: "POST", body: formData });
          const data = await res.json();
          const imageUrl = data.secure_url;
          if (imageUrl) {
            await navigator.clipboard.writeText(`Check my game result 🎮: ${imageUrl}`);
            alert("Instagram doesn’t support direct sharing. ✅ Link copied! Paste it in DM or story.");
          } else {
            alert("Upload succeeded but no URL returned.");
          }
        } catch (err) {
          console.error("Cloudinary upload failed:", err);
          alert("Failed to upload image for Instagram sharing.");
        }
      } else {
        await navigator.clipboard.writeText(text);
        alert(`Game stats copied to clipboard! Share them on ${platform}.`);
      }
    }
  } catch (error) {
    console.error("Error during sharing process:", error);
    alert("Failed to share game results. Please try again.");
  }



  };

  return (
    <div className="end-screen">
      <div className="end-container">
        <h2 className="end-title">Game Over .!!</h2>

        {/* Score Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{scoreState.score}</div>
            <div className="stat-label">Total Score</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{scoreState.hits}</div>
            <div className="stat-label">Hits</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{scoreState.misses}</div>
            <div className="stat-label">Misses</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{happinessPercentage}%</div>
            <div className="stat-label">Happiness</div>
          </div>
        </div>

        {/* Happiness Meter */}
        <div className="happiness-meter">
          <div className="happiness-bar">
            <div
              className="happiness-fill"
              style={{ width: `${happinessPercentage}%` }}
            ></div>
          </div>
          <p className="feedback-message">{getFeedbackMessage(happinessPercentage)}</p>
        </div>

        {/* Category Breakdown */}
        <div className="category-breakdown">
          <h3>Category Breakdown</h3>
          <div className="category-bars">
            {Object.entries(scoreState.categoryScores).map(([category, score]) => (
              <div key={category} className="category-bar">
                <span className="category-name">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </span>
                <div className="bar-container">
                  <div
                    className={`bar ${category}`}
                    style={{
                      width: `${
                        (score / Math.max(...Object.values(scoreState.categoryScores))) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
                <span className="category-score">{score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="action-buttons">
          <button className="action-button primary" onClick={resetGame}>
            Play Again
          </button>
          <button
            className="action-button secondary"
            onClick={() =>
              dispatchSettings({
                type: "RESET",
                payload: {
                  difficulty: "medium",
                  targetSize: "medium",
                  gameDuration: 60,
                  categoryFocus: "happy",
                  themeEffect: "none",
                  showHUD: true,
                },
              })
            }
          >
            Change Settings
          </button>
        </div>

        {/* Social Icons */}
        <div className="share-icons">
          <button className="icon-btn twitter" onClick={() => handleShare("twitter")}>
            <FaTwitter />
          </button>
          <button className="icon-btn whatsapp" onClick={() => handleShare("whatsapp")}>
            <FaWhatsapp />
          </button>
          <button className="icon-btn instagram" onClick={() => handleShare("instagram")}>
            <FaInstagram />
          </button>
          <button className="icon-btn facebook" onClick={() => handleShare("facebook")}>
            <FaFacebook />
          </button>
          <button className="icon-btn telegram" onClick={() => handleShare("telegram")}>
            <FaTelegram />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Find;
