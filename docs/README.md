# Workout Timer

A mobile-first workout timer application where you can create, configure, and save different sequences of exercise timers that run one after another.

## Features

- 📋 Create named workout sequences
- ⏱️ Add, remove, and customize timers
- 🎨 Three timer types with different colors:
  - **Setup** (Blue): For setting up or getting out of an exercise
  - **Rest** (Green): Rest periods between exercises
  - **Effort** (Orange): Active workout periods
- 🔊 Distinct audio beeps for each timer type
- 📱 Mobile-first responsive design
- 💾 All workouts saved to browser local storage
- ⏯️ Start, pause, resume, and stop workouts

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run deploy  # Deploy to GitHub Pages
```

## Development

The project uses:
- Vue 3 with TypeScript
- Vite for bundling
- Vuetify for UI components
- Pinia for state management
- Web Audio API for timer sounds

## Project Structure

```
src/
├── components/     # Vue components
├── pages/         # Page components
├── plugins/       # Vue plugins (Vuetify, router, etc.)
├── router/        # Route definitions
├── stores/        # Pinia stores
├── styles/        # SCSS styles
├── types/         # TypeScript type definitions
├── utils/         # Utility functions
└── App.vue        # Root component
```
