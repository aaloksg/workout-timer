import { TimerType } from '@/types/workout'

export const getTimerColor = (type?: TimerType): string => {
  if (!type) return '#999'
  const colors: Record<TimerType, string> = {
    setup: '#2196F3',
    rest: '#4CAF50',
    effort: '#FF9800'
  }
  return colors[type]
}

export const getTimerTypeLabel = (type?: TimerType): string => {
  if (!type) return ''
  const labels: Record<TimerType, string> = {
    setup: 'Setup',
    rest: 'Rest',
    effort: 'Effort'
  }
  return labels[type]
}
