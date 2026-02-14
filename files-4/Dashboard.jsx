import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Calendar, Heart } from 'lucide-react';

const MOOD_EMOJIS = {
  happy: '😊',
  calm: '😌',
  neutral: '😐',
  anxious: '😰',
  sad: '😢',
  stressed: '😤',
};

const Dashboard = ({ checkIns }) => {
  const stats = useMemo(() => {
    if (!checkIns || checkIns.length === 0) return null;

    const last7Days = checkIns.slice(-7);
    const totalIntensity = last7Days.reduce((sum, c) => sum + c.intensity, 0);
    const avgIntensity = (totalIntensity / last7Days.length).toFixed(1);

    // Calculate streak
    let streak = 0;
    const today = new Date().setHours(0, 0, 0, 0);
    for (let i = checkIns.length - 1; i >= 0; i--) {
      const checkInDate = new Date(checkIns[i].timestamp).setHours(0, 0, 0, 0);
      const daysDiff = Math.floor((today - checkInDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === streak) {
        streak++;
      } else {
        break;
      }
    }

    return {
      totalCheckIns: checkIns.length,
      avgIntensity,
      streak,
    };
  }, [checkIns]);

  const chartData = useMemo(() => {
    if (!checkIns || checkIns.length === 0) return [];

    return checkIns.slice(-7).map((checkIn) => ({
      date: new Date(checkIn.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      intensity: checkIn.intensity,
      mood: checkIn.mood,
    }));
  }, [checkIns]);

  if (!checkIns || checkIns.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <h3>No check-ins yet</h3>
          <p>Start tracking your emotions to see your patterns</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '30px', color: '#374151' }}>Your Emotional Journey</h2>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h4>Total Check-ins</h4>
          <div className="stat-value">
            <Calendar size={30} style={{ marginBottom: '10px' }} />
            <div>{stats.totalCheckIns}</div>
          </div>
        </div>

        <div className="stat-card">
          <h4>Current Streak</h4>
          <div className="stat-value">
            <TrendingUp size={30} style={{ marginBottom: '10px' }} />
            <div>{stats.streak} days</div>
          </div>
        </div>

        <div className="stat-card">
          <h4>Avg Intensity (7 days)</h4>
          <div className="stat-value">
            <Heart size={30} style={{ marginBottom: '10px' }} />
            <div>{stats.avgIntensity}/10</div>
          </div>
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="chart-container">
          <h3 style={{ marginBottom: '20px', color: '#374151' }}>Intensity Trend (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="intensity" 
                stroke="#667eea" 
                strokeWidth={3}
                dot={{ fill: '#667eea', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="history-list">
        <h3 style={{ marginBottom: '20px', color: '#374151' }}>Recent Check-ins</h3>
        {checkIns.slice().reverse().slice(0, 5).map((checkIn, index) => (
          <div key={index} className="history-item">
            <div className="history-item-header">
              <div className="history-item-mood">
                {MOOD_EMOJIS[checkIn.mood]} {checkIn.mood.charAt(0).toUpperCase() + checkIn.mood.slice(1)}
                <span style={{ marginLeft: '10px', fontSize: '1rem', color: '#667eea' }}>
                  ({checkIn.intensity}/10)
                </span>
              </div>
              <div className="history-item-date">
                {new Date(checkIn.timestamp).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </div>
            </div>
            {checkIn.note && (
              <div className="history-item-note">{checkIn.note}</div>
            )}
            {checkIn.tags && checkIn.tags.length > 0 && (
              <div className="history-item-tags">
                {checkIn.tags.map((tag) => (
                  <span key={tag} className="history-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
