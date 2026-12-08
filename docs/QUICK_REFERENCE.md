# Workout Timer - Quick Reference Card

## 🏃 User Guide

### Create a Workout
1. Enter workout name in input field
2. Click "Create Workout"
3. Click pencil icon to edit

### Add Timers
1. In workout editor, select timer type (Setup/Rest/Effort)
2. Enter timer name (e.g., "Push-ups")
3. Set duration in seconds
4. Click "Add Timer"

### Run a Workout
1. Click play button on workout
2. Click "Start" to begin first timer
3. Use controls to Pause/Resume/Skip
4. App automatically advances to next timer
5. Final timer plays double beep when done

### Edit/Delete
- Click pencil to edit timer name/duration
- Click trash to remove timer
- Confirm deletions when prompted

---

## 🔊 Audio Guide

### Timer Types
| Type | Color | Start | End |
|------|-------|-------|-----|
| Setup | Blue | 800 Hz | 600 Hz |
| Rest | Green | 1000 Hz | 800 Hz |
| Effort | Orange | 1200 Hz | 1000 Hz |

### Sound Pattern
- During workout: **Start beep** only for each timer
- Last timer: **Start + End beep** (double beep)

---

## 💾 Data Storage

All data saved automatically to browser:
- ✓ Workouts stored in LocalStorage
- ✓ Session progress saved
- ✓ Survives page refresh

**To reset**: Clear browser cache/storage

---

## 🛠️ Developer Guide

### Commands
```bash
npm run dev        # Start dev server (port 3000)
npm run type-check # Check TypeScript errors
npm run lint       # Check code style
npm run lint:fix   # Auto-fix code style
npm run build      # Create production build
npm run deploy     # Deploy to GitHub Pages
```

### Project Structure
```
src/
├── components/     # UI components
├── pages/         # Page views
├── stores/        # State (Pinia)
├── types/         # TypeScript types
├── utils/         # Helpers (audio)
├── styles/        # SCSS
├── plugins/       # Vue plugins
└── router/        # Routes
```

### Key Files
| File | Purpose |
|------|---------|
| `workout-store.ts` | State management |
| `audio.ts` | Sound generation |
| `WorkoutTimer.vue` | Timer UI |
| `WorkoutEditor.vue` | Workout config |

---

## 🌐 URLs

### Local Development
- Dev Server: `http://localhost:3000`

### Production
- GitHub Pages: `https://aaloksg.github.io/workout-timer/`

---

## ⚡ Performance

- **Bundle Size**: Optimized with Vite
- **Audio**: Web Audio API (no external files)
- **Storage**: Browser LocalStorage (fast)
- **Updates**: RequestAnimationFrame (smooth 60fps)

---

## 🐛 Troubleshooting

### No sounds?
- Check browser volume
- Ensure not muted
- Try clicking play button first
- Some browsers require user interaction

### Data not saving?
- Check if LocalStorage is enabled
- Try clearing cache
- Ensure site storage not blocked

### Build fails?
- Delete `node_modules` and `dist`
- Run `npm install` again
- Ensure Node.js 18+

---

## 📋 Keyboard Shortcuts

| Action | Key |
|--------|-----|
| Add Timer | Enter (in name field) |
| Save Workout Name | Enter (in name field) |

---

## 🎯 Tips & Tricks

1. **Quick Workout**: Create a quick 5-minute warm-up with 3 timers
2. **HIIT Training**: Mix setup (30s) + effort (40s) + rest (20s) cycles
3. **Cool-down**: End with longer rest timers
4. **Naming**: Use exercise names for quick reference during workout
5. **Reuse**: Create template workouts and duplicate for variations

---

## 📱 Mobile Optimization

- Touch-friendly 48px minimum buttons
- Full-screen timer display
- Landscape mode supported
- Responsive fonts

---

## 🔐 Privacy & Data

- **No Server Required**: Everything runs locally
- **No Cloud Sync**: Data stored only in your browser
- **No Tracking**: No analytics or tracking
- **Offline Ready**: Works without internet

---

**Last Updated**: Project Complete  
**Version**: 1.0.0  
**License**: Open Source
