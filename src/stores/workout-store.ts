/**
 * stores/workout-store.ts
 *
 * Pinia store for workout management
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Workout, Timer, WorkoutSession, TimerType } from '@/types/workout'

const WORKOUTS_STORAGE_KEY = 'workout-timer-workouts'
const SESSION_STORAGE_KEY = 'workout-timer-session'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

function loadWorkouts(): Workout[] {
  const raw = localStorage.getItem(WORKOUTS_STORAGE_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveWorkouts(workouts: Workout[]): void {
  localStorage.setItem(WORKOUTS_STORAGE_KEY, JSON.stringify(workouts))
}

function loadSession(): WorkoutSession | null {
  const raw = localStorage.getItem(SESSION_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function saveSession(session: WorkoutSession): void {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
}

function clearSession(): void {
  localStorage.removeItem(SESSION_STORAGE_KEY)
}

export const useWorkoutStore = defineStore('workout', () => {
  const workouts = ref<Workout[]>(loadWorkouts())
  const currentSession = ref<WorkoutSession | null>(loadSession())

  const allWorkouts = computed(() => workouts.value)

  const hasWorkouts = computed(() => workouts.value.length > 0)

  const currentWorkout = computed(() => {
    if (!currentSession.value) return null
    return workouts.value.find((w) => w.id === currentSession.value!.workoutId)
  })

  const currentTimer = computed(() => {
    if (!currentWorkout.value || !currentSession.value) return null
    return currentWorkout.value.timers[currentSession.value.currentTimerIndex]
  })

  const isLastTimer = computed(() => {
    if (!currentWorkout.value || !currentSession.value) return false
    return currentSession.value.currentTimerIndex === currentWorkout.value.timers.length - 1
  })

  const createWorkout = (name: string): Workout => {
    const workout: Workout = {
      id: generateId(),
      name,
      timers: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    workouts.value.push(workout)
    saveWorkouts(workouts.value)
    return workout
  }

  const deleteWorkout = (id: string): void => {
    workouts.value = workouts.value.filter((w) => w.id !== id)
    saveWorkouts(workouts.value)
    if (currentSession.value?.workoutId !== id) return
    currentSession.value = null
    clearSession()
  }

  const updateWorkoutName = (id: string, name: string): void => {
    const workout = workouts.value.find((w) => w.id === id)
    if (!workout) return
    workout.name = name
    workout.updatedAt = Date.now()
    saveWorkouts(workouts.value)
  }

  const addTimer = (workoutId: string, type: TimerType, name: string, duration: number): void => {
    const workout = workouts.value.find((w) => w.id === workoutId)
    if (!workout) return

    const timer: Timer = {
      id: generateId(),
      name,
      type,
      duration,
    }
    workout.timers.push(timer)
    workout.updatedAt = Date.now()
    saveWorkouts(workouts.value)
  }

  const removeTimer = (workoutId: string, timerId: string): void => {
    const workout = workouts.value.find((w) => w.id === workoutId)
    if (!workout) return

    workout.timers = workout.timers.filter((t) => t.id !== timerId)
    workout.updatedAt = Date.now()
    saveWorkouts(workouts.value)
  }

  const updateTimer = (workoutId: string, timerId: string, name: string, duration: number): void => {
    const workout = workouts.value.find((w) => w.id === workoutId)
    if (!workout) return

    const timer = workout.timers.find((t) => t.id === timerId)
    if (!timer) return
    timer.name = name
    timer.duration = duration
    workout.updatedAt = Date.now()
    saveWorkouts(workouts.value)
  }

  const startWorkout = (workoutId: string): void => {
    if (!workouts.value.find((w) => w.id === workoutId)) return

    const session: WorkoutSession = {
      workoutId,
      currentTimerIndex: 0,
      timeRemaining: 0,
      isRunning: false,
      isPaused: false,
      startedAt: null,
      pausedAt: null,
    }
    currentSession.value = session
    saveSession(session)
  }

  const playTimer = (): void => {
    if (!currentSession.value || !currentTimer.value) return

    currentSession.value.isRunning = true
    currentSession.value.isPaused = false
    currentSession.value.startedAt = Date.now() - currentSession.value.timeRemaining * 1000
    currentSession.value.pausedAt = null
    saveSession(currentSession.value)
  }

  const pauseTimer = (): void => {
    if (!currentSession.value) return

    currentSession.value.isRunning = false
    currentSession.value.isPaused = true
    currentSession.value.pausedAt = Date.now()
    saveSession(currentSession.value)
  }

  const resumeTimer = (): void => {
    if (!currentSession.value) return
    playTimer()
  }

  const stopWorkout = (): void => {
    currentSession.value = null
    clearSession()
  }

  const nextTimer = (): void => {
    if (!currentSession.value || !currentWorkout.value) return

    if (currentSession.value.currentTimerIndex >= currentWorkout.value.timers.length - 1) return
    currentSession.value.currentTimerIndex++
    currentSession.value.timeRemaining = 0
    currentSession.value.isRunning = false
    currentSession.value.isPaused = false
    currentSession.value.startedAt = null
    currentSession.value.pausedAt = null
    saveSession(currentSession.value)
  }

  const updateTimeRemaining = (timeRemaining: number): void => {
    if (!currentSession.value) return
    currentSession.value.timeRemaining = timeRemaining
    saveSession(currentSession.value)
  }

  return {
    workouts: allWorkouts,
    hasWorkouts,
    currentSession: computed(() => currentSession.value),
    currentWorkout,
    currentTimer,
    isLastTimer,
    createWorkout,
    deleteWorkout,
    updateWorkoutName,
    addTimer,
    removeTimer,
    updateTimer,
    startWorkout,
    playTimer,
    pauseTimer,
    resumeTimer,
    stopWorkout,
    nextTimer,
    updateTimeRemaining,
  }
})
