import React, { useState, useEffect } from 'react';
import CheckInForm from './components/CheckInForm';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import { LogOut, BarChart3, PlusCircle } from 'lucide-react';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [checkIns, setCheckIns] = useState([]);
  const [activeTab, setActiveTab] = useState('checkin');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved session
    const savedUser = localStorage.getItem('emotionalHubUser');
    const savedCheckIns = localStorage.getItem('emotionalHubCheckIns');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedCheckIns) {
      setCheckIns(JSON.parse(savedCheckIns));
    }
    
    setLoading(false);
  }, []);

  const handleAuth = ({ email, password, name, isLogin, isDemo }) => {
    if (isDemo) {
      // Demo user with sample data
      const demoUser = { 
        email: 'demo@emotional-hub.com', 
        name: 'Demo User',
        uid: 'demo-user-id' 
      };
      
      const demoCheckIns = [
        {
          mood: 'happy',
          intensity: 8,
          note: 'Had a great day at work! Finally finished that big project.',
          tags: ['Work'],
          timestamp: new Date(Date.now() - 86400000 * 0).toISOString(),
        },
        {
          mood: 'stressed',
          intensity: 7,
          note: 'Feeling overwhelmed with deadlines approaching.',
          tags: ['Work', 'Sleep'],
          timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
        },
        {
          mood: 'calm',
          intensity: 6,
          note: 'Meditation helped me feel more centered today.',
          tags: ['Health', 'Exercise'],
          timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          mood: 'anxious',
          intensity: 8,
          note: 'Worried about upcoming presentation.',
          tags: ['Work'],
          timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
        },
        {
          mood: 'happy',
          intensity: 9,
          note: 'Spent quality time with family. Feeling grateful.',
          tags: ['Family', 'Social'],
          timestamp: new Date(Date.now() - 86400000 * 4).toISOString(),
        },
        {
          mood: 'neutral',
          intensity: 5,
          note: 'Just an ordinary day, nothing special.',
          tags: [],
          timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
        },
        {
          mood: 'sad',
          intensity: 6,
          note: 'Missing friends who moved away.',
          tags: ['Relationships', 'Social'],
          timestamp: new Date(Date.now() - 86400000 * 6).toISOString(),
        },
      ];
      
      setUser(demoUser);
      setCheckIns(demoCheckIns);
      localStorage.setItem('emotionalHubUser', JSON.stringify(demoUser));
      localStorage.setItem('emotionalHubCheckIns', JSON.stringify(demoCheckIns));
      return;
    }

    // Simple auth simulation (in real app, use Firebase Auth)
    const newUser = {
      email,
      name: name || email.split('@')[0],
      uid: Math.random().toString(36).substr(2, 9)
    };
    
    setUser(newUser);
    localStorage.setItem('emotionalHubUser', JSON.stringify(newUser));
  };

  const handleCheckIn = (checkInData) => {
    const newCheckIns = [...checkIns, checkInData];
    setCheckIns(newCheckIns);
    localStorage.setItem('emotionalHubCheckIns', JSON.stringify(newCheckIns));
    
    // Auto-switch to dashboard after check-in
    setTimeout(() => setActiveTab('dashboard'), 500);
  };

  const handleLogout = () => {
    setUser(null);
    setCheckIns([]);
    localStorage.removeItem('emotionalHubUser');
    localStorage.removeItem('emotionalHubCheckIns');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div className="loading">Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuth={handleAuth} />;
  }

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <div>
            <h2 style={{ color: '#667eea', marginBottom: '5px' }}>
              Welcome back, {user.name}! 👋
            </h2>
            <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
              {user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              background: '#f3f4f6',
              border: '2px solid #e5e7eb',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#374151',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.borderColor = '#667eea'}
            onMouseOut={(e) => e.target.style.borderColor = '#e5e7eb'}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === 'checkin' ? 'active' : ''}`}
            onClick={() => setActiveTab('checkin')}
          >
            <PlusCircle size={18} style={{ display: 'inline', marginRight: '5px' }} />
            Check In
          </button>
          <button
            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <BarChart3 size={18} style={{ display: 'inline', marginRight: '5px' }} />
            Dashboard
          </button>
        </div>
      </div>

      {activeTab === 'checkin' && <CheckInForm onSubmit={handleCheckIn} />}
      {activeTab === 'dashboard' && <Dashboard checkIns={checkIns} />}
    </div>
  );
}

export default App;
