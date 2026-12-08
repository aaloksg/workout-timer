# Getting Started with Workout Timer

## Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation & Setup

1. **Clone/Navigate to the project:**
   ```bash
   cd workout-timer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

## Development

### Available Commands

```bash
# Start development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Fix linting issues
npm run lint:fix

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

## How to Use the App

### Creating a Workout

1. Enter a name for your workout (e.g., "Morning Routine", "HIIT Session")
2. Click "Create Workout"
3. Click the pencil icon next to your workout to edit it

### Adding Timers to a Workout

1. In the workout editor, scroll to "Add Timer"
2. Select timer type:
   - **Setup** (Blue): Preparation or cooldown phase
   - **Rest** (Green): Recovery period
   - **Effort** (Orange): Active exercise period
3. Enter timer name (e.g., "Push-ups", "Hold Plank")
4. Set duration in seconds
5. Click "Add Timer"

### Running a Workout

1. From the main page, click the play button on your workout
2. The timer will display:
   - Current exercise name
   - Countdown timer
   - Progress bar
   - Upcoming timers in the queue

### Timer Controls

- **Start**: Begin the current timer
- **Pause**: Pause the ongoing timer
- **Resume**: Continue after pausing
- **Skip to Next**: Jump to the next timer in sequence
- **Stop Workout**: End the entire workout

## Features

### Timer Types & Sounds

Each timer type has distinct audio cues:

**Setup Timer** (Blue #2196F3)
- Start: 800 Hz tone
- End: 600 Hz tone

**Rest Timer** (Green #4CAF50)
- Start: 1000 Hz tone
- End: 800 Hz tone

**Effort Timer** (Orange #FF9800)
- Start: 1200 Hz tone
- End: 1000 Hz tone

### Sound Behavior

- **Regular timers**: Only start beep when timer begins
- **Last timer**: Both start and end beeps sound (double beep)
- Sounds are played using Web Audio API for compatibility

### Data Persistence

- All workouts are automatically saved to your browser's local storage
- Workout progress during a session is also saved
- If you close the app during a workout, your progress is preserved
- Clear browser storage to reset all data

## Project Structure

```
workout-timer/
├── public/              # Static assets
├── src/
│   ├── components/      # Vue components
│   │   ├── WorkoutEditor.vue
│   │   ├── WorkoutTimer.vue
│   │   └── TimerEditDialog.vue
│   ├── pages/          # Page components
│   │   └── index.vue
│   ├── stores/         # Pinia state management
│   │   └── workout-store.ts
│   ├── types/          # TypeScript definitions
│   │   └── workout.ts
│   ├── utils/          # Utility functions
│   │   └── audio.ts
│   ├── styles/         # SCSS styles
│   │   └── settings.scss
│   ├── plugins/        # Vue plugins
│   │   ├── index.ts
│   │   └── vuetify.ts
│   ├── router/         # Vue Router
│   │   └── index.ts
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.mts
└── README.md
```

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deploy to GitHub Pages

```bash
npm run deploy
```

This will:
1. Build the project
2. Create a 404.html redirect
3. Deploy to `https://aaloksg.github.io/workout-timer/`

**Prerequisites for deployment:**
- GitHub repository set up
- gh-pages package (already in dependencies)
- Repository settings configured for GitHub Pages

## Troubleshooting

### No Audio Sounds
- Check browser audio settings
- Ensure volume is not muted
- Some browsers require user interaction before playing sounds
- Try clicking play button first, then audio should work

### Workouts Not Saving
- Check if browser storage is enabled
- Clear browser cache and try again
- Ensure cookies/storage is not blocked for this site

### Build Errors
- Delete `node_modules` and `dist` folders
- Run `npm install` again
- Ensure Node.js version is 18+

## Browser Compatibility

- Modern browsers with Web Audio API support
- Mobile-friendly design for iOS and Android
- Tested on Chrome, Firefox, Safari

## Development Notes

- Uses Vue 3 Composition API with `<script setup>`
- Vuetify Material Design components
- TypeScript strict mode enabled
- Responsive design mobile-first approach
- Local storage for persistence

## Questions or Issues?

Refer to the main [README.md](README.md) for more information or check the implementation details in [IMPLEMENTATION.md](IMPLEMENTATION.md).
