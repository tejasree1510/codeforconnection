import React, { useState } from 'react';
import { Mail, Lock, User } from 'lucide-react';

const Auth = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuth({ email, password, name, isLogin });
  };

  const handleDemoLogin = () => {
    onAuth({ 
      email: 'demo@emotional-hub.com', 
      password: 'demo123', 
      isLogin: true,
      isDemo: true 
    });
  };

  return (
    <div className="container">
      <div className="card auth-container">
        <div className="header">
          <h1>💙 Emotional Check-In Hub</h1>
          <p>Your safe space for emotional wellness</p>
        </div>

        <div className="affirmation" style={{ fontSize: '1rem', padding: '15px', margin: '20px 0' }}>
          "The first step to healing is acknowledging how you feel"
        </div>

        <button onClick={handleDemoLogin} className="auth-button" style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none'
        }}>
          🚀 Try Demo (No signup needed)
        </button>

        <div style={{ 
          textAlign: 'center', 
          margin: '20px 0', 
          color: '#6b7280',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }}></div>
          <span>or</span>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }}></div>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div style={{ position: 'relative' }}>
              <User size={20} style={{ 
                position: 'absolute', 
                left: '15px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#6b7280'
              }} />
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                style={{ paddingLeft: '45px' }}
                required={!isLogin}
              />
            </div>
          )}

          <div style={{ position: 'relative' }}>
            <Mail size={20} style={{ 
              position: 'absolute', 
              left: '15px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#6b7280'
            }} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              style={{ paddingLeft: '45px' }}
              required
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={20} style={{ 
              position: 'absolute', 
              left: '15px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#6b7280'
            }} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              style={{ paddingLeft: '45px' }}
              required
            />
          </div>

          <button type="submit" className="submit-button">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#6b7280' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              cursor: 'pointer',
              fontWeight: '600',
              textDecoration: 'underline'
            }}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
