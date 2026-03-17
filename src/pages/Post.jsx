/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Heart, MessageCircle, Share2, Search, Plus, X, Send, Filter } from 'lucide-react';
import "./Post.css";

const Post = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [dialogMessage, setDialogMessage] = useState("");

  const { anonUser, name } = location.state || {};

  const [posts, setPosts] = useState([
    // Depression posts
    {
      id: 1,
      username: 'Alex Thompson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      title: 'Feeling empty and lost',
      description: 'I wake up every morning feeling like there\'s no purpose. Everything feels gray and meaningless. I used to enjoy things but now nothing brings me joy.',
      image: null,
      hearts: 47,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'Therapist_Sarah', comment: 'These feelings are valid. Consider reaching out to a mental health professional. You\'re not alone in this.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
        { id: 2, username: 'RecoveryJourney', comment: 'I\'ve been there. Small daily routines helped me - even just making my bed felt like an accomplishment.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Recovery' }
      ],
      timeAgo: '2 hours ago',
      category: 'Depression'
    },
    {
      id: 2,
      username: 'Maya Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
      title: 'Can\'t get out of bed anymore',
      description: 'It\'s been weeks since I\'ve felt motivated to do anything. Simple tasks feel overwhelming and I just want to sleep all day.',
      image: null,
      hearts: 34,
      isHeartedByUser: true,
      comments: [
        { id: 1, username: 'MentalHealthAdvocate', comment: 'Please consider professional help. Depression is treatable and you deserve support.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Advocate' }
      ],
      timeAgo: '5 hours ago',
      category: 'Depression'
    },
    {
      id: 3,
      username: 'Jordan Kim',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
      title: 'Lost interest in everything I loved',
      description: 'Music, art, friends - nothing excites me anymore. I feel like I\'m just going through the motions of living.',
      image: null,
      hearts: 28,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'CreativeHealer', comment: 'Anhedonia is a symptom, not a permanent state. Art therapy helped me reconnect with joy slowly.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Creative' }
      ],
      timeAgo: '1 day ago',
      category: 'Depression'
    },

    // Anger Issues posts
    {
      id: 4,
      username: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      title: 'I explode over small things',
      description: 'Traffic, slow internet, minor inconveniences - everything triggers intense rage. I\'ve damaged relationships and I hate who I become.',
      image: null,
      hearts: 31,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'AngerCoach', comment: 'Recognize your triggers and practice the pause. Count to 10 before reacting.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Coach' },
        { id: 2, username: 'MindfulMike', comment: 'Deep breathing exercises helped me. 4-7-8 technique works wonders in heated moments.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mindful' }
      ],
      timeAgo: '3 hours ago',
      category: 'Anger'
    },
    {
      id: 5,
      username: 'Ryan Foster',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan',
      title: 'Road rage is ruining my life',
      description: 'I can\'t drive without getting furious at other drivers. It\'s affecting my blood pressure and relationships.',
      image: null,
      hearts: 22,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'DrivingInstructor', comment: 'Leave earlier to reduce time pressure. Play calming music during drives.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Instructor' }
      ],
      timeAgo: '6 hours ago',
      category: 'Anger'
    },

    // Love Failure posts
    {
      id: 6,
      username: 'Emma Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      title: 'Heartbroken after 5 years together',
      description: 'They said they fell out of love. I don\'t know how to exist without them. Everything reminds me of what we had.',
      image: null,
      hearts: 89,
      isHeartedByUser: true,
      comments: [
        { id: 1, username: 'HeartHealer', comment: 'Grief is love with nowhere to go. Allow yourself to feel it. This pain will transform into wisdom.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Healer' },
        { id: 2, username: 'RecoveredHeart', comment: 'One year post-breakup here. It gets better. Focus on rediscovering who you are alone.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Recovered' }
      ],
      timeAgo: '4 hours ago',
      category: 'Love Failure'
    },
    {
      id: 7,
      username: 'David Park',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      title: 'They chose someone else',
      description: 'Found out my partner was seeing someone else for months. I feel stupid, betrayed, and worthless.',
      image: null,
      hearts: 67,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'BetrayalSupport', comment: 'Their betrayal reflects their character, not your worth. You deserved honesty.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Support' }
      ],
      timeAgo: '8 hours ago',
      category: 'Love Failure'
    },

    // Study problems
    {
      id: 8,
      username: 'Lisa Chang',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
      title: 'Procrastination is destroying my grades',
      description: 'I have three assignments due tomorrow and I haven\'t started. I keep scrolling social media instead of studying.',
      image: null,
      hearts: 43,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'StudyHacker', comment: 'Try the Pomodoro technique - 25 min study, 5 min break. Makes tasks feel less overwhelming.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hacker' },
        { id: 2, username: 'ProductivityPro', comment: 'Remove social media apps during study time. Use website blockers if needed.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pro' }
      ],
      timeAgo: '1 hour ago',
      category: 'Study'
    },
    {
      id: 9,
      username: 'Sam Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam',
      title: 'Test anxiety is paralyzing me',
      description: 'I know the material but freeze during exams. My mind goes blank and I panic.',
      image: null,
      hearts: 38,
      isHeartedByUser: true,
      comments: [
        { id: 1, username: 'AnxietyCoach', comment: 'Practice relaxation techniques before exams. Progressive muscle relaxation can help.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AnxietyCoach' }
      ],
      timeAgo: '7 hours ago',
      category: 'Study'
    },

    // Home problems
    {
      id: 10,
      username: 'Rachel Green',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
      title: 'Family conflicts every day',
      description: 'Living with parents is causing constant arguments. Different values and expectations are tearing us apart.',
      image: null,
      hearts: 29,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'FamilyTherapist', comment: 'Set boundaries and communicate needs clearly. Family therapy can help bridge generational gaps.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=FamilyTherapist' }
      ],
      timeAgo: '9 hours ago',
      category: 'Home'
    },
    {
      id: 11,
      username: 'Tom Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom',
      title: 'Roommate nightmare situation',
      description: 'My roommate never cleans, brings strangers over at night, and uses my stuff without asking.',
      image: null,
      hearts: 25,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'ConflictResolver', comment: 'Have a calm, direct conversation about house rules. Document agreements in writing.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Resolver' }
      ],
      timeAgo: '12 hours ago',
      category: 'Home'
    },

    // Work problems
    {
      id: 12,
      username: 'Jennifer Lopez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
      title: 'Toxic boss making life hell',
      description: 'Constant criticism, unrealistic deadlines, and public humiliation. I dread going to work every day.',
      image: null,
      hearts: 54,
      isHeartedByUser: true,
      comments: [
        { id: 1, username: 'HRProfessional', comment: 'Document all incidents with dates/times. Consider speaking with HR about hostile work environment.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HR' },
        { id: 2, username: 'CareerCoach', comment: 'Update your resume and start job searching. Your mental health is worth more than any job.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Career' }
      ],
      timeAgo: '5 hours ago',
      category: 'Work'
    },
    {
      id: 13,
      username: 'Marcus Davis',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
      title: 'Burnout from overworking',
      description: 'Working 70+ hours a week. I\'ve lost passion for my career and feel exhausted constantly.',
      image: null,
      hearts: 41,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'BurnoutRecovery', comment: 'Take time off if possible. Burnout is a medical condition that needs recovery time.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BurnoutRecovery' }
      ],
      timeAgo: '1 day ago',
      category: 'Work'
    },

    // Loneliness posts
    {
      id: 14,
      username: 'Sophia Martinez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia',
      title: 'No real friends at 25',
      description: 'Everyone seems to have their social circles figured out. I feel invisible and struggle to connect with people.',
      image: null,
      hearts: 72,
      isHeartedByUser: true,
      comments: [
        { id: 1, username: 'SocialConnector', comment: 'Join hobby groups or volunteer. Shared activities make friendships more natural.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Connector' },
        { id: 2, username: 'LonelinessSupport', comment: 'Quality over quantity. One genuine friend is worth more than many surface-level connections.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LonelinessSupport' }
      ],
      timeAgo: '3 hours ago',
      category: 'Loneliness'
    },
    {
      id: 15,
      username: 'Kevin Brown',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin',
      title: 'Weekends are the hardest',
      description: 'Everyone posts about hangouts and activities. I spend weekends alone, scrolling social media, feeling more isolated.',
      image: null,
      hearts: 58,
      isHeartedByUser: false,
      comments: [
        { id: 1, username: 'WeekendWarrior', comment: 'Plan solo activities you enjoy - museums, hikes, coffee shops. Self-company can be fulfilling.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Warrior' }
      ],
      timeAgo: '6 hours ago',
      category: 'Loneliness'
    }
  ]);

  const [selectedPost, setSelectedPost] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  // Add Problem Form State
  const [newProblem, setNewProblem] = useState({
    title: '',
    description: '',
    category: 'Depression'
  });

  const categories = ['All', 'Depression', 'Anger', 'Love Failure', 'Study', 'Home', 'Work', 'Loneliness'];

  const handleHeartClick = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          hearts: post.isHeartedByUser ? post.hearts - 1 : post.hearts + 1,
          isHeartedByUser: !post.isHeartedByUser
        };
      }
      return post;
    }));
  };

  // inside Post.jsx - replace submitNewProblem with this
const submitNewProblem = async () => {
  if (!newProblem.title.trim() || !newProblem.description.trim()) return;

  try {
    const response = await fetch('http://localhost:3001/api/anonymous-post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        anonUser: anonUser || 'Anonymous',
        title: newProblem.title,
        description: newProblem.description,
        category: newProblem.category
      })
    });

    // handle non-JSON responses safely
    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (!response.ok) {
      // Try to parse JSON error, otherwise fallback to text
      let errorMessage = 'Failed to save post';
      try {
        const errData = isJson ? await response.json() : { error: await response.text() };
        errorMessage = errData.error || errData.message || errorMessage;
      } catch (parseErr) {
        console.error('Error parsing error response:', parseErr);
      }
      alert(`Error: ${errorMessage}`);
      return;
    }

    const data = isJson ? await response.json() : null;

    // Build newPost from backend-provided post if available, otherwise use fallback
    const serverPost = data?.post || null;

    const newPost = serverPost ? {
      id: serverPost.id || data.postId,
      username: serverPost.anonUser || (anonUser || 'Anonymous'),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
      title: serverPost.title || newProblem.title,
      description: serverPost.description || newProblem.description,
      image: null,
      hearts: 0,
      isHeartedByUser: false,
      comments: [],
      timeAgo: 'Just now',
      category: serverPost.category || newProblem.category
    } : {
      id: data?.postId || Date.now(),
      username: anonUser || 'Anonymous',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
      title: newProblem.title,
      description: newProblem.description,
      image: null,
      hearts: 0,
      isHeartedByUser: false,
      comments: [],
      timeAgo: 'Just now',
      category: newProblem.category
    };

    // Use functional update to avoid stale closure issues
    setPosts(prevPosts => [newPost, ...prevPosts]);

    // If a post modal is open for this post, sync it too
    if (selectedPost && selectedPost.id === newPost.id) {
      setSelectedPost(newPost);
    }

    setNewProblem({ title: '', description: '', category: 'Depression' });
    setShowAddModal(false);
    setShowSuccessDialog(true);

    // OPTIONAL: navigate somewhere after success
    // navigate('/somewhere'); // uncomment if you want to redirect

  } catch (error) {
    console.error('Submit new problem error:', error);
    alert('Failed to save post. Please try again.');
  }
};


  const handleAddComment = (postId) => {
    if (!newComment.trim()) return;
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            id: Date.now(),
            username: name || 'Anonymous',
            comment: newComment,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'
          }]
        };
      }
      return post;
    }));
    setNewComment('');
  };

  // Dialog Box Component
const DialogBox = ({ message, onClose }) => {
  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <p>{message}</p>
        <button onClick={onClose} className="dialog-btn">OK</button>
      </div>
    </div>
  );
};


  const handleAddProblem = () => {
    if (!newProblem.title.trim() || !newProblem.description.trim()) return;

    const problem = {
      id: Date.now(),
      username: name || 'Anonymous',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
      title: newProblem.title,
      description: newProblem.description,
      image: null,
      hearts: 0,
      isHeartedByUser: false,
      comments: [],
      timeAgo: 'Just now',
      category: newProblem.category
    };

    setPosts([problem, ...posts]);
    setNewProblem({ title: '', description: '', category: 'Depression' });
    setShowAddModal(false);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="problem-share-app">
      {/* Header with Username */}
      <div className="header">
        <div className="header-top">
          <div className="user-welcome">
            <h2>Welcome back, <span className="username">{name || "Anonymous"}</span>!</h2>
          </div>
          <button className="back-btn" onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
        </div>
        
        <div className="header-main">
          <div className="app-branding">
            <h1 className="app-title">💚 Share your problem</h1>
            <p className="app-tagline">Share struggles, find support & healing</p>
          </div>
          
          <div className="header-actions">
            <div className="search-container">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search problems..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button 
              className="add-post-btn"
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={18} />
              Share Problem
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <Filter size={16} />
          <div className="category-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                data-category={category.toLowerCase().replace(' ', '')}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="feed">
          {filteredPosts.map(post => (
            <div key={post.id} className="post-card" onClick={() => setSelectedPost(post)}>
              <div className="post-header">
                <div className="user-info">
                  <img src={post.avatar} alt={post.username} className="avatar" />
                  <div className="user-details">
                    <h4 className="post-username">{post.username}</h4>
                    <span className="post-time">{post.timeAgo}</span>
                  </div>
                </div>
                <span className="category-badge" data-category={post.category.toLowerCase().replace(' ', '')}>{post.category}</span>
              </div>

              <div className="post-content">
                <h3 className="post-title">💭 {post.title}</h3>
                <p className="post-description">{post.description}</p>
              </div>

              <div className="post-actions">
                <button 
                  className={`action-btn heart-btn ${post.isHeartedByUser ? 'hearted' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleHeartClick(post.id);
                  }}
                >
                  <Heart size={18} fill={post.isHeartedByUser ? '#ef4444' : 'none'} />
                  <span>{post.hearts}</span>
                </button>
                
                <button className="action-btn comment-btn">
                  <MessageCircle size={18} />
                  <span>{post.comments.length}</span>
                </button>
                
                <button className="action-btn share-btn">
                  <Share2 size={18} />
                  <span>Share</span>
                </button>
              </div>

              <div className="comments-preview">
                {post.comments.slice(0, 2).map(comment => (
                  <div key={comment.id} className="preview-comment">
                    <img src={comment.avatar} alt={comment.username} className="comment-avatar" />
                    <span className="comment-text">
                      <strong>{comment.username}:</strong> {comment.comment}
                    </span>
                  </div>
                ))}
                {post.comments.length > 2 && (
                  <button className="view-all-comments">
                    View all {post.comments.length} comments
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-section">
            <h3>🔥 Most Supported This Week</h3>
            <div className="trending-problems">
              {posts.slice(0, 3).map(post => (
                <div key={`trending-${post.id}`} className="trending-item">
                  <span className="trending-title">{post.title}</span>
                  <span className="trending-hearts">💚 {post.hearts}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>💡 Sharing Tips</h3>
            <div className="tips-list">
              <div className="tip-item">Be honest about your feelings</div>
              <div className="tip-item">Include specific details for better support</div>
              <div className="tip-item">Show empathy by supporting others</div>
              <div className="tip-item">Remember: you're not alone in this</div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Problem Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content add-problem-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-user-info">
                <h3>💚 Share Your Problem</h3>
                <p>Your feelings matter. Let the community support you.</p>
              </div>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">What's troubling you?</label>
                <input
                  type="text"
                  placeholder="Give your problem a clear title..."
                  className="form-input"
                  value={newProblem.title}
                  onChange={(e) => setNewProblem({...newProblem, title: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tell us more about it</label>
                <textarea
                  placeholder="Describe your situation in detail. The more context you provide, the better support you'll receive..."
                  className="form-textarea"
                  rows="6"
                  value={newProblem.description}
                  onChange={(e) => setNewProblem({...newProblem, description: e.target.value})}
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={newProblem.category}
                  onChange={(e) => setNewProblem({...newProblem, category: e.target.value})}
                >
                  <option value="Depression">💔 Depression</option>
                  <option value="Anger">😡 Anger Issues</option>
                  <option value="Love Failure">💸 Love Failure</option>
                  <option value="Study">📚 Study Problems</option>
                  <option value="Home">🏠 Home & Family</option>
                  <option value="Work">💼 Work Issues</option>
                  <option value="Loneliness">😔 Loneliness</option>
                </select>
              </div>

              <div className="form-actions">
                <button 
                  className="cancel-btn"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
              <button 
  type="button"
  className="submit-btn"
  onClick={submitNewProblem}
  disabled={!newProblem.title.trim() || !newProblem.description.trim()}
>
  Share Problemm
</button>


              </div>
            </div>
          </div>
        </div>
      )}

   {showSuccessDialog && (
  <div className="success-dialog-overlay">
    <div className="success-dialog">
      <h3>✅ Post Saved</h3>
      <p>Your problem has been shared successfully.</p>
      <button onClick={() => setShowSuccessDialog(false)}>OK</button>
    </div>
  </div>
)}




      {/* Post Detail Modal */}
      {selectedPost && (
        <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-user-info">
                <img src={selectedPost.avatar} alt={selectedPost.username} className="modal-avatar" />
                <div>
                  <h4>{selectedPost.username}</h4>
                  <span>{selectedPost.timeAgo}</span>
                </div>
              </div>
              <button className="close-btn" onClick={() => setSelectedPost(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <h2 className="modal-title">💭 {selectedPost.title}</h2>
              <p className="modal-description">{selectedPost.description}</p>

              <div className="modal-actions">
                <button 
                  className={`modal-heart-btn ${selectedPost.isHeartedByUser ? 'hearted' : ''}`}
                  onClick={() => handleHeartClick(selectedPost.id)}
                >
                  <Heart size={20} fill={selectedPost.isHeartedByUser ? '#ef4444' : 'none'} />
                  <span>{selectedPost.hearts} Hearts</span>
                </button>
              </div>

              <div className="comments-section">
                <h3>💬 Support & Advice ({selectedPost.comments.length})</h3>
                
                <div className="add-comment">
                  <input
                    type="text"
                    placeholder="Offer support or advice..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="comment-input"
                  />
                  <button 
                    className="send-comment-btn"
                    onClick={() => handleAddComment(selectedPost.id)}
                  >
                    <Send size={18} />
                  </button>
                </div>

                <div className="comments-list">
                  {selectedPost.comments.map(comment => (
                    <div key={comment.id} className="comment-item">
                      <img src={comment.avatar} alt={comment.username} className="comment-avatar" />
                      <div className="comment-content">
                        <strong>{comment.username}</strong>
                        <p>{comment.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;