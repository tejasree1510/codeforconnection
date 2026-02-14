import React, { useState } from 'react';
import { Smile, Meh, Frown, Heart, Cloud, Zap } from 'lucide-react';

const MOODS = [
  { emoji: '😊', label: 'Happy', value: 'happy', icon: Smile },
  { emoji: '😌', label: 'Calm', value: 'calm', icon: Heart },
  { emoji: '😐', label: 'Neutral', value: 'neutral', icon: Meh },
  { emoji: '😰', label: 'Anxious', value: 'anxious', icon: Cloud },
  { emoji: '😢', label: 'Sad', value: 'sad', icon: Frown },
  { emoji: '😤', label: 'Stressed', value: 'stressed', icon: Zap },
];

const TAGS = [
  'Work', 'Relationships', 'Health', 'Family', 
  'Money', 'Sleep', 'Exercise', 'Social'
];

const AFFIRMATIONS = [
  "Taking time to check in with yourself is brave.",
  "Your feelings are valid, whatever they are.",
  "You're doing better than you think.",
  "It's okay to not be okay sometimes.",
  "You deserve kindness, especially from yourself.",
];

const CheckInForm = ({ onSubmit }) => {
  const [selectedMood, setSelectedMood] = useState('');
  const [intensity, setIntensity] = useState(5);
  const [note, setNote] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleTagToggle = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMood) {
      alert('Please select a mood');
      return;
    }

    const checkIn = {
      mood: selectedMood,
      intensity,
      note,
      tags: selectedTags,
      timestamp: new Date().toISOString(),
    };

    await onSubmit(checkIn);
    
    // Show success message
    setShowSuccess(true);
    
    // Reset form
    setSelectedMood('');
    setIntensity(5);
    setNote('');
    setSelectedTags([]);

    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const randomAffirmation = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];

  return (
    <div className="card">
      <div className="header">
        <h1>How are you feeling?</h1>
        <p>Take a moment to check in with yourself</p>
      </div>

      {showSuccess && (
        <div className="success-message">
          ✓ Check-in saved! {randomAffirmation}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mood-selector">
          <h3>Select your mood</h3>
          <div className="mood-grid">
            {MOODS.map((mood) => (
              <button
                key={mood.value}
                type="button"
                className={`mood-button ${selectedMood === mood.value ? 'selected' : ''}`}
                onClick={() => setSelectedMood(mood.value)}
              >
                <div>{mood.emoji}</div>
                <span className="mood-label">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedMood && (
          <>
            <div className="slider-container">
              <label>Intensity (1-10)</label>
              <input
                type="range"
                min="1"
                max="10"
                value={intensity}
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                className="slider"
              />
              <div className="slider-value">{intensity}/10</div>
            </div>

            <div className="mood-selector">
              <h3>What's on your mind? (optional)</h3>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share as much or as little as you'd like..."
              />
            </div>

            <div className="tags-container">
              <h3>What's this about?</h3>
              <div className="tags-grid">
                {TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`tag-button ${selectedTags.includes(tag) ? 'selected' : ''}`}
                    onClick={() => handleTagToggle(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="submit-button">
              Save Check-In
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default CheckInForm;
