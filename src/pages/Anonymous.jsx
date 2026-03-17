 

import React, { useState, useEffect, useRef } from 'react';
import './Anonymous.css';
import { useNavigate ,useLocation} from 'react-router-dom';
const Anonymous = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [visibleSections, setVisibleSections] = useState({});
  const [hoveredSection, setHoveredSection] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const sectionsRef = useRef([]);

  const emotionalWords = ['Fear', 'Anger', 'Hope', 'Love', 'Pain', 'Joy', 'Doubt', 'Peace'];
  
  const reflections = [
    {
      id: 'anger',
      title: 'Anger Issues',
      color: '#ff4444',
      gradient: 'linear-gradient(135deg, #ff4444, #cc1100, #990000)',
      teaser: "Anger burns within, consuming peace and connection...",
      fullText: "Anger… it feels like a firestorm inside. Every word, every thought, fuels it. It convinces you that you're in control, yet it devours your trust, your patience, your peace. The fire rages, leaving behind ash of relationships, missed chances, and silent regrets. Even a single outburst can echo endlessly, shaping loneliness from the ruins of connection."
    },
    {
      id: 'loneliness',
      title: 'Loneliness',
      color: '#4488ff',
      gradient: 'linear-gradient(135deg, #4488ff, #2266cc, #004499)',
      teaser: "Crowds surround you, yet silence clings to your heart...",
      fullText: "Crowds surround you, but the silence clings. People smile, talk, laugh — yet when your heart longs for understanding, only echoes return. Loneliness doesn't scream; it whispers. Each conversation is a reminder that true connection is rare, fleeting, and often just out of reach. In that quiet, you learn the weight of unseen absence, the ache of longing unnoticed."
    },
    {
      id: 'failure',
      title: 'Fear of Failure',
      color: '#44ff88',
      gradient: 'linear-gradient(135deg, #44ff88, #22cc66, #009944)',
      teaser: "Every step forward feels like standing at a precipice...",
      fullText: "Every step forward feels like a precipice. Failure isn't just falling; it echoes in the mind, replaying doubts, highlighting flaws, whispering that even success is undeserved. Your heart pounds, your thoughts fracture, yet each climb is necessary. And still, fear lingers, reminding you how fragile each step truly is."
    },
    {
      id: 'anxiety',
      title: 'Stress & Anxiety',
      color: '#ffff44',
      gradient: 'linear-gradient(135deg, #ffff44, #cccc22, #999900)',
      teaser: "Anxiety hides in quiet corners, in shallow breaths...",
      fullText: "Anxiety hides in quiet corners, in shallow breaths, in restless nights. It is unseen but relentless, whispering: 'You're not enough.' Every thought circles, loops, repeats. The mind races even when the world is still, and the heart learns to dance to a rhythm it never chose."
    },
    {
      id: 'relationships',
      title: 'Broken Relationships',
      color: '#aa44ff',
      gradient: 'linear-gradient(135deg, #aa44ff, #8822cc, #660099)',
      teaser: "Connections shatter silently, leaving memories sharp as glass...",
      fullText: "Connections shatter silently. One day, laughter filled the space; the next, silence. Memories linger sharp as glass, questions echoing endlessly. Relationships leave marks unseen but deeply felt, reminding you of what was and what could have been."
    },
    {
      id: 'doubt',
      title: 'Self-Doubt',
      color: '#ff8844',
      gradient: 'linear-gradient(135deg, #ff8844, #cc6622, #994400)',
      teaser: "You face yourself, but the reflection questions every choice...",
      fullText: "You face yourself, but the reflection questions every choice. Strength is clouded by doubt; confidence feels borrowed. Self-doubt isn't about failing others, it's about failing yourself silently. Yet even in cracks, light sometimes filters in, hinting at resilience."
    }
  ];

  
  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 500);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const observerOptions = {
      threshold: 0.3,
      rootMargin: '-50px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-reflection-id');
          setVisibleSections(prev => ({ ...prev, [id]: true }));
        }
      });
    }, observerOptions);

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      observer.disconnect();
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToReflections = () => {
    document.getElementById('reflections').scrollIntoView({ behavior: 'smooth' });
  };


const location = useLocation();
const navigate = useNavigate();
const guestCredentials = location.state?.guestCredentials;
const guestName = guestCredentials?.username || "Stranger";

const goToPosts = () => {
    navigate("/posts", { state: { anonUser: guestCredentials, name: guestName } });
  };


  return (
    <div className="anonymous-container">
      {/* Floating Words */}
      {emotionalWords.map((word, index) => (
        <div
          key={word}
          className="floating-word"
          style={{
            animationDelay: `${index * 2}s`,
            left: `${10 + (index * 12)}%`,
            top: `${20 + (index % 3) * 25}%`
          }}
        >
          {word}
        </div>
      ))}

      {/* Constellation Background */}
      <div className="constellation-bg">
        {Array.from({ length: 100 }, (_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-gradient"></div>
        <div className="hero-content">
             <h1 className={`hero-title ${heroLoaded ? 'loaded' : ''}`}>
                  <span>Welcome, {guestName}.</span>
                   <span>Behind every silence,</span>
                    <span>a story waits to be heard.</span>
              </h1>


          <p className={`hero-subtitle ${heroLoaded ? 'loaded' : ''}`}>
            In the depths of human experience, emotions flow like rivers through the landscape of our souls.
          </p>
          <button 
            className={`portal-button ${heroLoaded ? 'loaded' : ''}`}
            onClick={scrollToReflections}
          >
            <span>Explore the Depths</span>
            <div className="ripple"></div>
          </button>
        </div>
      </section>

      {/* Problem Reflections */}
      <section id="reflections" className="reflections-section">
        <div className="section-header">
          <h2 className="section-title">Emotional Landscapes</h2>
          <p className="section-subtitle">Each emotion tells a story, each story reveals a truth</p>
        </div>

        <div className="reflections-container">
          {reflections.map((reflection, index) => (
            <div
              key={reflection.id}
              ref={(el) => (sectionsRef.current[index] = el)}
              data-reflection-id={reflection.id}
              className={`reflection-item ${index % 2 === 0 ? 'left' : 'right'} ${
                visibleSections[reflection.id] ? 'visible' : ''
              } ${hoveredSection === reflection.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredSection(reflection.id)}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <div className="reflection-image">
                <div 
                  className="image-placeholder"
                  style={{ background: reflection.gradient }}
                >
                  <div className={`emotion-symbol ${reflection.id}`}></div>
                  {hoveredSection === reflection.id && (
                    <div className="particle-effects">
                      {Array.from({ length: 20 }, (_, i) => (
                        <div key={i} className={`particle ${reflection.id}-particle`}></div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="reflection-content">
                <h3 className="reflection-title" style={{ color: reflection.color }}>
                  {reflection.title}
                </h3>
                
                <div className="text-container">
                  <p className="teaser-text">
                    {reflection.teaser}
                  </p>
                  
                  <div className={`full-text ${reflection.id}-reveal`}>
                    {reflection.fullText.split('. ').map((sentence, idx) => (
                      <span 
                        key={idx} 
                        className="sentence"
                        style={{ animationDelay: `${idx * 0.5}s` }}
                      >
                        {sentence}{idx < reflection.fullText.split('. ').length - 1 ? '. ' : ''}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className={`overlay-effects ${reflection.id}-overlay`}></div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Features Section */}
<section className="features-section">
  <div className="features-header">
    <h2 className="features-title">Connect & Explore</h2>
    <p className="features-subtitle">Choose your path to understanding and connection</p>
  </div>
  
  <div className="features-container">
    <div className="feature-circle chat-1to1">
      <div className="feature-icon">💬</div>
      <div className="feature-title">1-to-1 Chat</div>
    </div>
    
    <div className="feature-circle group-chat">
      <div className="feature-icon">👥</div>
      <div className="feature-title">Group Chat</div>
    </div>
    
    
    <div className="feature-circle view-post" onClick={goToPosts}>
            <div className="feature-icon">📖</div>
            <div className="feature-title">View Post</div>
          </div>


    <div className="feature-circle chat-consultant">
      <div className="feature-icon">🧠</div>
      <div className="feature-title">Chat with Consultant</div>
    </div>
  </div>
</section>

      {/* Mouse Cursor Effect */}
      <div 
        className="cursor-glow"
        style={{
          left: mousePosition.x,
          top: mousePosition.y
        }}
      ></div>
    </div>
  );
};

export default Anonymous;