/**
 * utils/audio.ts
 *
 * Audio utilities for timer beeps
 */

export type BeepType = 'start' | 'end'
export type TimerSoundType = 'setup' | 'rest' | 'effort'

interface BeepConfig {
  frequency: number
  duration: number
  volume: number
}

const BEEP_CONFIGS: Record<TimerSoundType, Record<BeepType, BeepConfig>> = {
  setup: {
    start: { frequency: 800, duration: 150, volume: 0.3 },
    end: { frequency: 600, duration: 200, volume: 0.3 },
  },
  rest: {
    start: { frequency: 1000, duration: 150, volume: 0.3 },
    end: { frequency: 800, duration: 200, volume: 0.3 },
  },
  effort: {
    start: { frequency: 1200, duration: 150, volume: 0.3 },
    end: { frequency: 1000, duration: 200, volume: 0.3 },
  },
}

function playBeep(frequency: number, duration: number, volume: number): void {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(volume, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + duration / 1000)
  } catch (error) {
    console.error('Failed to play beep:', error)
  }
}

export function playStartBeep(timerType: TimerSoundType): void {
  const config = BEEP_CONFIGS[timerType].start
  playBeep(config.frequency, config.duration, config.volume)
}

export function playEndBeep(timerType: TimerSoundType): void {
  const config = BEEP_CONFIGS[timerType].end
  playBeep(config.frequency, config.duration, config.volume)
}

export function playDoubleBeep(timerType: TimerSoundType): void {
  const startConfig = BEEP_CONFIGS[timerType].start
  const endConfig = BEEP_CONFIGS[timerType].end
  playBeep(startConfig.frequency, startConfig.duration, startConfig.volume)
  setTimeout(() => {
    playBeep(endConfig.frequency, endConfig.duration, endConfig.volume)
  }, startConfig.duration + 50)
}
