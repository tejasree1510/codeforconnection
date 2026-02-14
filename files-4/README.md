# 💙 Emotional Check-In Hub

**Code for Connection: App & Web Development Contest Submission**

A 12-hour hackathon project that strengthens human connection, communication, and emotional well-being through authentic emotional check-ins.

## 🎯 Problem Statement

In our hyper-connected world, people struggle with:
- Superficial "I'm fine" responses that mask true feelings
- Lack of safe spaces for emotional authenticity
- Difficulty tracking and understanding emotional patterns
- Isolation despite constant digital communication

## 💡 Solution

**Emotional Check-In Hub** is a compassionate platform where users can:
- ✅ Quickly log their genuine emotional state (30 seconds)
- 📊 Track mood patterns over time with visual insights
- 🎯 Tag emotions with context (work, health, relationships)
- 💭 Optional journaling for deeper reflection
- 🌟 Receive gentle affirmations and encouragement

## ✨ Key Features

### 1. Quick Emotional Check-In
- Visual mood selector with 6 core emotions
- Intensity slider (1-10)
- Optional notes for deeper sharing
- Context tags (Work, Family, Health, etc.)

### 2. Personal Dashboard
- Mood trend visualization (last 7 days)
- Streak tracking for consistent check-ins
- Average intensity metrics
- Complete check-in history

### 3. Thoughtful UX
- Calming gradient design
- Positive affirmations after each check-in
- Non-judgmental, supportive language
- Privacy-first approach

## 🛠 Tech Stack

- **Frontend**: React 18 with Hooks
- **Styling**: Custom CSS (Tailwind-inspired utilities)
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Build Tool**: Vite (fast development)
- **Data Storage**: LocalStorage (demo) / Firebase ready
- **Auth**: Simple demo mode + Firebase Auth ready

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone or download the project**
```bash
cd emotional-checkin-hub
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

### Try the Demo
Click "Try Demo (No signup needed)" to explore with pre-loaded sample data!

## 📦 Project Structure

```
emotional-checkin-hub/
├── src/
│   ├── components/
│   │   ├── Auth.jsx           # Login/signup interface
│   │   ├── CheckInForm.jsx    # Mood logging form
│   │   └── Dashboard.jsx      # Analytics & history
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   ├── index.css              # Global styles
│   └── firebase.js            # Firebase config (optional)
├── index.html
├── package.json
└── vite.config.js
```

## 🔥 Firebase Setup (Optional)

To enable real authentication and cloud storage:

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Enable Firestore Database
4. Copy your config and update `src/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  // ... rest of config
};
```

## 🎨 Design Principles

1. **Emotional Safety**: Calming colors, gentle language, no pressure
2. **Quick & Easy**: 30-second check-ins to reduce friction
3. **Privacy-First**: Your data stays private (local or your Firebase)
4. **Positive Reinforcement**: Affirmations celebrate vulnerability
5. **Insights Over Judgment**: Patterns without criticism

## 🏆 Hackathon Criteria Alignment

✅ **Strengthens Human Connection**: Encourages authentic emotional sharing  
✅ **Improves Communication**: Breaks down "I'm fine" barriers  
✅ **Emotional Well-being**: Self-awareness through mood tracking  
✅ **Rapid Innovation**: Built in 12 hours with focus on MVP  
✅ **Teamwork Ready**: Modular components for collaboration  

## 📊 Sample Use Cases

1. **Daily Mental Health Check**: Track mood patterns to identify triggers
2. **Therapy Companion**: Share trends with mental health professionals
3. **Workplace Wellness**: Anonymous team emotional pulse checks
4. **Long-Distance Relationships**: Share emotional state with loved ones
5. **Personal Growth**: Reflect on emotional journey over time

## 🔮 Future Enhancements

- **Safe Circles**: Share check-ins with 3-5 trusted people
- **AI Reflection Prompts**: Contextual questions based on patterns
- **Anonymous Peer Support**: Match with others feeling similar emotions
- **Mood Prediction**: "You tend to feel stressed on Mondays"
- **Integration**: Export data for therapy, journal apps
- **Accessibility**: Screen reader support, high-contrast mode

## 🤝 Contributing

This is a hackathon project, but improvements are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

MIT License - feel free to use for your own projects

## 👥 Team

Built with ❤️ for Code for Connection Hackathon

## 🙏 Acknowledgments

- Inspired by the need for authentic emotional connection
- Built with compassion for mental health awareness
- Design philosophy: "Your feelings are valid"

---

**Remember**: Taking time to check in with yourself is brave. You're doing better than you think. 💙
