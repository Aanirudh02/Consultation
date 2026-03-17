import React from 'react';
import './Testimonials.css'; // Custom CSS for styles & animations

const testimonials = [
      {
    profile: 'src/assets/indhu.jpeg',
    name: 'Indhu',
    problem: 'Self-doubt',
    description: 'I struggled with low self-esteem, but therapy built my confidence.',
    consultant: 'Dr. Shalini Desai',
    sessions: 6,
    change: 'I believe in myself and my abilities.',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' // pastel peach
  },
  {
    profile: 'src/assets/react.svg', // Unique profile images
    name: 'Arjun Mehta',
    problem: 'Love Failure',
    description: 'I was heartbroken, therapy helped me heal and move forward.',
    consultant: 'Dr. Priya Sharma',
    sessions: 12,
    change: 'Now, I feel hopeful and open to new relationships.',
    gradient: 'linear-gradient(135deg, #d8bfd8 0%, #e0c3fc 100%)' // pastel purple
  },
  {
    profile: 'src/assets/varma.jpeg',
    name: 'Simran Kapoor',
    problem: 'Betrayal',
    description: 'After being cheated, I lost trust, but counseling helped rebuild it.',
    consultant: 'Dr. Amit Verma',
    sessions: 8,
    change: 'I trust myself and others again.',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' // mint-green
  },
  {
    profile: 'src/assets/Ponvannan.jpg',
    name: 'Rajesh Singh',
    problem: 'Mistreatment',
    description: 'I faced workplace bullying, therapy gave me confidence.',
    consultant: 'Dr. Ananya Rao',
    sessions: 15,
    change: 'I stand up for myself and feel empowered.',
    gradient: 'linear-gradient(135deg, #faaca8 0%, #ddd6f3 100%)' // pastel pink
  },
  {
    profile: 'src/assets/sitaram.jpg',
    name: 'Meena Jain',
    problem: 'Failing in Life',
    description: 'After repeated failures, I was depressed, but now I see hope.',
    consultant: 'Dr. Vikram Patel',
    sessions: 10,
    change: 'I am optimistic and driven again.',
    gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)' // pastel magenta-blue
  },
  {
    profile: 'src/assets/baskar.jpg',
    name: 'Deepak Tomar',
    problem: 'Anxiety',
    description: 'Sessions helped me manage panic attacks and sleep better.',
    consultant: 'Dr. Neha Goyal',
    sessions: 20,
    change: 'I am relaxed and sleep peacefully.',
    gradient: 'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)' // neon pink-lilac
  },
  {
    profile: 'src/assets/k.jpg',
    name: 'Priyanka Dey',
    problem: 'Career Pressure',
    description: 'I felt lost in my career, but guidance brought clarity.',
    consultant: 'Dr. Sameer Tiwari',
    sessions: 7,
    change: 'I found my direction and joy in work.',
    gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' // pastel blue
  },
  {
    profile: 'src/assets/k.jpg',
    name: 'Suresh Iyer',
    problem: 'Family Issues',
    description: 'Therapy restored my bond with my parents.',
    consultant: 'Dr. Radhika Sen',
    sessions: 11,
    change: 'My family life is peaceful and loving.',
    gradient: 'linear-gradient(135deg, #f9d423 0%, #ff4e50 100%)' // neon orange-yellow
  },
  {
    profile: 'src/assets/k.jpg',
    name: 'Asha Reddy',
    problem: 'Loneliness',
    description: 'I felt isolated, now I’m socially active again.',
    consultant: 'Dr. Rohit Bhasin',
    sessions: 12,
    change: 'I have meaningful connections now.',
    gradient: 'linear-gradient(135deg, #b8c6db 0%, #f5f7fa 100%)' // silver-white pastel
  },
 
  
];

const TestimonialCard = ({ profile, name, problem, description, consultant, sessions, change, gradient }) => (
  <div className="testimonial-card" style={{ background: gradient }}>
    <div className="profile-img bounce-in">
      <img src={profile} alt={name} />
    </div>
    <h3 className="client-name">{name}</h3>
    <div className="problem-title">{problem}</div>
    <p className="problem-desc">{description}</p>
    <div className="consultant">Consultant: <span>{consultant}</span></div>
    <br />
    <div className="sessions">Sessions Taken: <span>{sessions}</span></div>
    <div className="change">{change}</div>
  </div>
);

const Testimonials = () => (
  <section className="testimonials-section">
    <div className="container">
      <h2 className="section-title">Transformational Stories</h2>
      <div className="testimonial-grid">
        {testimonials.map((data, idx) => (
          <TestimonialCard key={idx} {...data} />
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
