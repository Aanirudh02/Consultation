import React, { useState, useEffect, useRef } from 'react';
import { Heart, Volume2, VolumeX, Send, Globe, Sun, Moon } from 'lucide-react';

const TearsUnspoken = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [currentSound, setCurrentSound] = useState('rain');
  const [messages, setMessages] = useState([
    { id: 1, text: "I smile at work but cry in my car every lunch break", location: "New York", visible: true },
    { id: 2, text: "3 AM again... when did sleeping become so hard?", location: "London", visible: true },
    { id: 3, text: "They ask how I am. If only they knew the real answer.", location: "Tokyo", visible: true },
    { id: 4, text: "I have 500+ friends online but feel completely alone", location: "Paris", visible: true },
    { id: 5, text: "Some days I forget what genuine happiness feels like", location: "Sydney", visible: true }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [typingText, setTypingText] = useState('');
  const [showHope, setShowHope] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [secretMode, setSecretMode] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  
  const heroRef = useRef(null);
  const mirrorQuotes = [
    "What do you see when you look deeper?",
    "Behind every smile lies an untold story",
    "Do you recognize the pain behind the mask?",
    "Sometimes the strongest people cry the most",
    "Your reflection shows more than you think"
  ];

  const storySlides = [
    {
      before: "😊 Laughing with friends",
      after: "😢 Lying awake at 3 AM",
      quote: "She had thousands of followers, but not a single listener."
    },
    {
      before: "😄 Successful at work",
      after: "😭 Crying in bathroom stalls",
      quote: "Achievement feels empty when your heart is full of pain."
    },
    {
      before: "🤗 Always there for others",
      after: "😶 No one there for them",
      quote: "The helpers often need the most help."
    },
    {
      before: "💪 Appearing strong",
      after: "💔 Breaking inside",
      quote: "Some are too tired to cry anymore."
    }
  ];

  const emotions = [
    { emoji: '😊', label: 'Happy Mask', story: 'I wear this smile like armor, but underneath I\'m drowning.' },
    { emoji: '😔', label: 'Heavy Heart', story: 'Every day feels like carrying invisible weights.' },
    { emoji: '😢', label: 'Silent Tears', story: 'I cry when no one is watching, when the world sleeps.' },
    { emoji: '😭', label: 'Breaking Point', story: 'Some nights I sob until there are no tears left.' },
    { emoji: '😶', label: 'Numbness', story: 'I\'ve stopped feeling because feeling hurt too much.' },
    { emoji: '💔', label: 'Shattered', story: 'Broken hearts don\'t make noise when they break.' }
  ];

  // Loading animation effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    // Typing effect for loading text
    const loadingText = "Sometimes the heaviest tears… are the unseen ones.";
    let i = 0;
    const typeTimer = setInterval(() => {
      if (i < loadingText.length) {
        setTypingText(loadingText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typeTimer);
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(typeTimer);
    };
  }, []);

  // Auto-advance story slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % storySlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [storySlides.length]);

  // Mouse tracking for mirror effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Secret mode detection
  useEffect(() => {
    const handleKeyPress = (e) => {
      const newMode = secretMode + e.key;
      if (newMode === 'cry') {
        setShowSecret(true);
        setTimeout(() => setShowSecret(false), 5000);
        setSecretMode('');
      } else if ('cry'.startsWith(newMode)) {
        setSecretMode(newMode);
      } else {
        setSecretMode('');
      }
    };
    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [secretMode]);

  // Scroll detection for hope section
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > window.innerHeight * 2.5;
      setShowHope(scrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        text: newMessage.trim(),
        location: 'Anonymous',
        visible: true
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-black flex flex-col items-center justify-center relative overflow-hidden">
        {/* Animated tears */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-8 bg-blue-200 opacity-60 rounded-full animate-pulse"
              style={{
                left: `${20 + i * 15}%`,
                top: '-10%',
                animation: `tearfall 3s infinite ${i * 0.5}s ease-in`,
                background: 'linear-gradient(to bottom, rgba(59, 130, 246, 0.8), rgba(59, 130, 246, 0.3))'
              }}
            />
          ))}
        </div>

        {/* Main teardrop */}
        <div className="relative mb-16">
          <div className="w-24 h-32 bg-gradient-to-b from-blue-300 to-blue-600 rounded-b-full rounded-t-lg opacity-80 animate-bounce shadow-2xl">
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-white rounded-full opacity-40" />
          </div>
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-blue-400 opacity-30 rounded-full animate-pulse" />
        </div>

        {/* Loading text */}
        <div className="text-center px-8">
          <p className="text-gray-300 text-xl md:text-2xl font-light leading-relaxed">
            {typingText}
            <span className="animate-pulse">|</span>
          </p>
        </div>

        <style jsx>{`
          @keyframes tearfall {
            0% { transform: translateY(-10vh) opacity: 0; }
            10% { opacity: 0.8; }
            90% { opacity: 0.8; }
            100% { transform: translateY(110vh); opacity: 0; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-1000 ${showHope ? 'bg-gradient-to-b from-amber-50 to-orange-100' : 'bg-gradient-to-b from-gray-900 via-blue-900 to-black'} relative overflow-x-hidden`}>
      
      {/* Secret Rain Effect */}
      {showSecret && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-16 bg-blue-300 opacity-60 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animation: `tearfall 1s infinite linear`
              }}
            />
          ))}
          <div className="absolute inset-0 bg-blue-900 bg-opacity-20" />
        </div>
      )}

      {/* Sound Control */}
      <div className="fixed top-6 right-6 z-40 flex items-center space-x-3">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-3 bg-gray-800 bg-opacity-70 text-white rounded-full hover:bg-opacity-90 transition-all"
        >
          {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        {soundEnabled && (
          <select
            value={currentSound}
            onChange={(e) => setCurrentSound(e.target.value)}
            className="px-3 py-2 bg-gray-800 bg-opacity-70 text-white rounded text-sm border-none outline-none"
          >
            <option value="rain">Rain</option>
            <option value="piano">Piano</option>
            <option value="silence">Silence</option>
          </select>
        )}
      </div>

      {/* Floating Tears */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-6 bg-blue-200 opacity-30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.8}s`,
              animation: `float 6s infinite ease-in-out ${i * 0.5}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex flex-col justify-center items-center relative px-6 text-center">
        <div className="max-w-4xl mx-auto relative z-20">
          <div className="mb-8 relative">
            <div className="text-6xl md:text-8xl mb-4 relative group cursor-pointer">
              <span className="group-hover:hidden">😊</span>
              <span className="hidden group-hover:block absolute inset-0">😢</span>
            </div>
          </div>
          
          <h1 className={`text-4xl md:text-6xl font-light mb-6 leading-tight transition-colors duration-1000 ${
            showHope ? 'text-gray-800' : 'text-white'
          }`}>
            Tears Unspoken
          </h1>
          
          <p className={`text-xl md:text-2xl font-light mb-12 leading-relaxed transition-colors duration-1000 ${
            showHope ? 'text-gray-700' : 'text-gray-300'
          }`}>
            They smiled in public… but cried in silence for hours.
          </p>

          <div className="space-y-4">
            <button 
              onClick={() => document.getElementById('journey').scrollIntoView({ behavior: 'smooth' })}
              className={`px-8 py-4 rounded-full border-2 transition-all duration-500 ${
                showHope 
                  ? 'border-orange-500 text-orange-700 hover:bg-orange-500 hover:text-white' 
                  : 'border-white text-white hover:bg-white hover:text-gray-900'
              }`}
            >
              Begin the Journey
            </button>
          </div>
        </div>
      </section>

      {/* Story Slides */}
      <section id="journey" className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={`text-4xl font-light text-center mb-16 transition-colors duration-1000 ${
            showHope ? 'text-gray-800' : 'text-white'
          }`}>
            The Hidden Journey
          </h2>
          
          <div className="relative h-96 overflow-hidden rounded-2xl">
            {storySlides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ${
                  index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
                } ${showHope ? 'bg-gradient-to-r from-orange-50 to-amber-50' : 'bg-gradient-to-r from-gray-800 to-blue-800'}`}
              >
                <div className="h-full flex items-center justify-center">
                  <div className="text-center max-w-4xl px-6">
                    <div className="flex justify-center items-center space-x-12 mb-8">
                      <div className="text-center">
                        <div className="text-6xl mb-4">{slide.before.split(' ')[0]}</div>
                        <p className={`text-lg transition-colors duration-1000 ${
                          showHope ? 'text-gray-700' : 'text-gray-300'
                        }`}>
                          {slide.before.substring(2)}
                        </p>
                      </div>
                      
                      <div className={`text-4xl transition-colors duration-1000 ${
                        showHope ? 'text-orange-500' : 'text-blue-400'
                      }`}>
                        →
                      </div>
                      
                      <div className="text-center">
                        <div className="text-6xl mb-4">{slide.after.split(' ')[0]}</div>
                        <p className={`text-lg transition-colors duration-1000 ${
                          showHope ? 'text-gray-700' : 'text-gray-300'
                        }`}>
                          {slide.after.substring(2)}
                        </p>
                      </div>
                    </div>
                    
                    <p className={`text-xl italic transition-colors duration-1000 ${
                      showHope ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      "{slide.quote}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Slide indicators */}
          <div className="flex justify-center space-x-3 mt-8">
            {storySlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? (showHope ? 'bg-orange-500' : 'bg-blue-400') 
                    : 'bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Emotion Wheel */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className={`text-4xl font-light mb-16 transition-colors duration-1000 ${
            showHope ? 'text-gray-800' : 'text-white'
          }`}>
            How Do You Feel Today?
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {emotions.map((emotion, index) => (
              <button
                key={index}
                onClick={() => setSelectedEmotion(selectedEmotion === index ? null : index)}
                className={`p-8 rounded-2xl transition-all duration-500 transform hover:scale-105 ${
                  selectedEmotion === index 
                    ? (showHope ? 'bg-orange-100 border-2 border-orange-500' : 'bg-blue-800 border-2 border-blue-400') 
                    : (showHope ? 'bg-white bg-opacity-50 hover:bg-opacity-70' : 'bg-gray-800 bg-opacity-50 hover:bg-opacity-70')
                }`}
              >
                <div className="text-5xl mb-3">{emotion.emoji}</div>
                <p className={`text-sm font-medium transition-colors duration-1000 ${
                  showHope ? 'text-gray-700' : 'text-gray-300'
                }`}>
                  {emotion.label}
                </p>
              </button>
            ))}
          </div>
          
          {selectedEmotion !== null && (
            <div className={`p-8 rounded-2xl transition-all duration-500 ${
              showHope ? 'bg-orange-50 border border-orange-200' : 'bg-gray-800 bg-opacity-70'
            }`}>
              <p className={`text-xl italic transition-colors duration-1000 ${
                showHope ? 'text-gray-700' : 'text-gray-300'
              }`}>
                "{emotions[selectedEmotion].story}"
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Mirror of Truth */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className={`text-4xl font-light mb-16 transition-colors duration-1000 ${
            showHope ? 'text-gray-800' : 'text-white'
          }`}>
            Mirror of Truth
          </h2>
          
          <div className={`relative w-80 h-80 mx-auto rounded-full border-4 transition-all duration-1000 ${
            showHope ? 'border-orange-300 bg-gradient-to-br from-orange-50 to-amber-100' : 'border-blue-300 bg-gradient-to-br from-gray-700 to-blue-800'
          } flex items-center justify-center overflow-hidden cursor-none`}>
            <div className="absolute inset-4 rounded-full border-2 border-opacity-30 border-white" />
            <div className="absolute inset-8 rounded-full border border-opacity-20 border-white" />
            
            <p className={`text-lg italic px-8 text-center transition-colors duration-1000 ${
              showHope ? 'text-gray-700' : 'text-gray-300'
            }`}>
              {mirrorQuotes[Math.floor((mousePos.x + mousePos.y) / 100) % mirrorQuotes.length]}
            </p>
            
            <div 
              className={`absolute w-4 h-4 rounded-full transition-all duration-200 pointer-events-none ${
                showHope ? 'bg-orange-400' : 'bg-blue-400'
              } opacity-30`}
              style={{
                transform: `translate(${(mousePos.x % 200) - 100}px, ${(mousePos.y % 200) - 100}px)`
              }}
            />
          </div>
        </div>
      </section>

      {/* Cry Wall */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={`text-4xl font-light text-center mb-16 transition-colors duration-1000 ${
            showHope ? 'text-gray-800' : 'text-white'
          }`}>
            Anonymous Voices
          </h2>
          
          <div className={`p-8 rounded-2xl mb-8 transition-all duration-1000 ${
            showHope ? 'bg-orange-50 border border-orange-200' : 'bg-gray-800 bg-opacity-50'
          }`}>
            <div className="flex space-x-4">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Share your truth anonymously..."
                className={`flex-1 p-4 rounded-xl border-none outline-none transition-all duration-1000 ${
                  showHope ? 'bg-white text-gray-800 placeholder-gray-500' : 'bg-gray-700 text-white placeholder-gray-400'
                }`}
              />
              <button
                onClick={handleSendMessage}
                className={`p-4 rounded-xl transition-all hover:scale-105 ${
                  showHope 
                    ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {messages.slice(-9).map((message, index) => (
              <div
                key={message.id}
                className={`p-6 rounded-2xl transition-all duration-1000 animate-fade-in ${
                  showHope ? 'bg-white bg-opacity-70 border border-orange-100' : 'bg-gray-800 bg-opacity-70'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className={`text-base mb-4 transition-colors duration-1000 ${
                  showHope ? 'text-gray-700' : 'text-gray-300'
                }`}>
                  "{message.text}"
                </p>
                <div className="flex items-center justify-between">
                  <span className={`text-sm opacity-60 transition-colors duration-1000 ${
                    showHope ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {message.location}
                  </span>
                  <Heart size={16} className={`transition-colors duration-1000 ${
                    showHope ? 'text-orange-400' : 'text-blue-400'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Map of Tears */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className={`text-4xl font-light mb-16 transition-colors duration-1000 ${
            showHope ? 'text-gray-800' : 'text-white'
          }`}>
            We Are Not Alone
          </h2>
          
          <div className={`relative h-96 rounded-2xl transition-all duration-1000 ${
            showHope ? 'bg-gradient-to-br from-orange-50 to-amber-100' : 'bg-gradient-to-br from-gray-800 to-blue-900'
          } overflow-hidden`}>
            <Globe className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-colors duration-1000 ${
              showHope ? 'text-orange-300' : 'text-blue-300'
            }`} size={200} />
            
            {messages.slice(0, 8).map((message, index) => (
              <div
                key={message.id}
                className={`absolute w-4 h-4 rounded-full animate-pulse cursor-pointer transition-colors duration-1000 ${
                  showHope ? 'bg-orange-500' : 'bg-blue-400'
                } hover:scale-150 transition-transform`}
                style={{
                  left: `${20 + (index * 10)}%`,
                  top: `${30 + (index % 3) * 20}%`,
                  animationDelay: `${index * 0.5}s`
                }}
                title={message.text}
              />
            ))}
          </div>
          
          <p className={`mt-8 text-lg transition-colors duration-1000 ${
            showHope ? 'text-gray-600' : 'text-gray-400'
          }`}>
            Every dot represents someone sharing their truth. Click to read their story.
          </p>
        </div>
      </section>

      {/* Hope Section */}
      {showHope && (
        <section className="py-32 relative">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="text-8xl mb-8 animate-bounce">
              🌅
            </div>
            
            <h2 className="text-5xl font-light mb-8 text-gray-800">
              You Are Not Alone
            </h2>
            
            <p className="text-2xl mb-16 text-gray-700 leading-relaxed">
              One listener can save a life. One voice can break the silence.
            </p>
            
            <div className="space-y-6 md:space-y-0 md:space-x-8 md:flex md:justify-center">
              <button className="block w-full md:w-auto px-12 py-4 bg-orange-500 text-white rounded-full text-lg font-medium hover:bg-orange-600 transition-all transform hover:scale-105">
                Share Your Pain
              </button>
              <button className="block w-full md:w-auto px-12 py-4 bg-amber-500 text-white rounded-full text-lg font-medium hover:bg-amber-600 transition-all transform hover:scale-105">
                Be a Listener
              </button>
            </div>
            
            <div className="mt-16 grid md:grid-cols-3 gap-8 text-gray-700">
              <div className="p-6 bg-white bg-opacity-50 rounded-2xl">
                <h3 className="text-xl font-medium mb-3">Crisis Helpline</h3>
                <p>24/7 support when you need it most</p>
                <p className="text-orange-600 font-bold">988</p>
              </div>
              <div className="p-6 bg-white bg-opacity-50 rounded-2xl">
                <h3 className="text-xl font-medium mb-3">Online Therapy</h3>
                <p>Professional help from home</p>
                <p className="text-orange-600 font-bold">Available Now</p>
              </div>
              <div className="p-6 bg-white bg-opacity-50 rounded-2xl">
                <h3 className="text-xl font-medium mb-3">Support Groups</h3>
                <p>Connect with others who understand</p>
                <p className="text-orange-600 font-bold">Join Today</p>
              </div>
            </div>
          </div>
        </section>
      )}
      
      {/* Footer */}
      <footer className={`py-12 transition-all duration-1000 ${
        showHope ? 'bg-orange-100' : 'bg-gray-900'
      }`}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className={`text-lg mb-4 transition-colors duration-1000 ${
            showHope ? 'text-gray-700' : 'text-gray-400'
          }`}>
            "The wound is the place where the Light enters you." - Rumi
          </p>
          <p className={`transition-colors duration-1000 ${
            showHope ? 'text-gray-600' : 'text-gray-500'
          }`}>
            Made with 💙 for those who need to be heard
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default TearsUnspoken;