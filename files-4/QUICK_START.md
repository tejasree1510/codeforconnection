# 🚀 QUICK SETUP - Read This First!

## What You Got

A complete, working React app for the Code for Connection hackathon called **Emotional Check-In Hub**.

## File Structure
```
emotional-checkin-hub/
├── src/                    # Source code
│   ├── components/         # React components
│   ├── App.jsx            # Main app
│   ├── main.jsx           # Entry point
│   └── index.css          # Styles
├── package.json           # Dependencies
├── README.md              # Full documentation
├── PITCH_DECK.md          # Presentation guide
└── index.html             # HTML entry
```

## ⚡ 2-Minute Setup

### Step 1: Open Terminal
Navigate to the project folder:
```bash
cd emotional-checkin-hub
```

### Step 2: Install Dependencies
```bash
npm install
```
⏱ This takes 2-3 minutes

### Step 3: Run the App
```bash
npm run dev
```

### Step 4: Open Browser
Go to: `http://localhost:5173`

### Step 5: Try Demo Mode
Click **"Try Demo (No signup needed)"** button

You'll see:
- ✅ Pre-loaded 7 days of sample check-ins
- ✅ Working mood charts
- ✅ Full check-in flow
- ✅ Dashboard with analytics

## 🎯 What Works Right Now

✅ **Full check-in flow** - Log moods with intensity, notes, and tags
✅ **Visual dashboard** - Charts showing mood trends over time  
✅ **Demo mode** - No signup needed, instant preview
✅ **Responsive design** - Works on desktop and mobile
✅ **LocalStorage** - Data persists between sessions
✅ **Beautiful UI** - Calming gradients, smooth animations

## 🔥 Optional: Add Firebase (15 minutes)

If you want real authentication and cloud storage:

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create new project
3. Enable **Authentication** (Email/Password)
4. Enable **Firestore Database**
5. Copy config from Project Settings
6. Update `src/firebase.js` with your config

## 📝 Customization Ideas

### Change Colors
Edit `src/index.css` - look for:
- `#667eea` (primary purple)
- `#764ba2` (secondary purple)

### Add More Moods
Edit `src/components/CheckInForm.jsx` - update `MOODS` array

### Change Affirmations
Edit `src/components/CheckInForm.jsx` - update `AFFIRMATIONS` array

## 🎤 For Your Demo Presentation

1. **Run the app** before judges arrive
2. **Have demo mode open** in browser
3. **Follow PITCH_DECK.md** for 3-min script
4. **Practice the demo flow** 5 times:
   - Select mood → Set intensity → Add note → Tag → Submit
   - Switch to Dashboard → Show trends

## 🐛 Troubleshooting

**"npm: command not found"**
→ Install Node.js from nodejs.org

**Port 5173 already in use**
→ Vite will auto-assign different port (check terminal)

**Charts not showing**
→ Check browser console, may need to add sample data

**Firebase errors**
→ You can skip Firebase entirely, LocalStorage works fine

## 📚 Key Files to Know

- `src/App.jsx` - Main app logic, tabs, auth
- `src/components/CheckInForm.jsx` - The mood logging form
- `src/components/Dashboard.jsx` - Charts and history
- `src/components/Auth.jsx` - Login/demo screen
- `src/index.css` - All styling

## 💡 Pro Tips

1. **Always use Demo Mode** for presentations (instant, no setup)
2. **Show the affirmation message** - judges love the supportive tone
3. **Point out the streak counter** - gamification element
4. **Highlight 30-second claim** - speed is key feature
5. **Emphasize privacy** - data stays local or in user's Firebase

## ✅ Final Checklist

Before hackathon demo:
- [ ] App runs without errors
- [ ] Demo mode loads sample data
- [ ] Charts render correctly
- [ ] Mobile view works (resize browser)
- [ ] Practiced pitch 3+ times
- [ ] Backup screenshots ready

## 🆘 Need Help?

Read the full README.md for detailed documentation.
Check PITCH_DECK.md for presentation guidance.

---

**You're ready to go! Good luck with the hackathon! 🚀💙**
