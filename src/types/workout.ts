/**
 * types/workout.ts
 *
 * Type definitions for workout timer
 */

export type TimerType = 'setup' | 'rest' | 'effort'

export interface Timer {
  id: string
  name: string
  type: TimerType
  duration: number // in seconds
}

export type NewTimer = Omit<Timer, 'id'>

export interface Workout {
  id: string
  name: string
  timers: Timer[]
  createdAt: number
  updatedAt: number
}

export interface WorkoutSession {
  workoutId: string
  currentTimerIndex: number
  timeRemaining: number
  isRunning: boolean
  isPaused: boolean
  startedAt: number | null
  pausedAt: number | null
}

export interface LocalStorageWorkouts {
  workouts: Workout[]
}
