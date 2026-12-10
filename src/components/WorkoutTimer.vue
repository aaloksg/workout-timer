<template>
  <div
    class="pa-4 d-flex flex-column"
    style="height: 100vh; height: 100dvh"
  >
    <ConfirmDialog ref="confirmDialog" />

    <CountdownModal
      v-if="showCountdown"
      @countdown-complete="onCountdownComplete"
    />

    <v-card
      elevation="2"
      class="mb-4"
      :color="`${getTimerColor(currentTimer?.type)}4F`"
      style=""
    >
      <v-card-text class="text-center position-relative">
        <div
          class="text-h4 mb-2"
          style="font-size: 2rem"
        >
          {{ currentTimer?.name }}
        </div>
        <v-chip
          :color="getTimerColor(currentTimer?.type)"
          text-color="white"
          compact
          style="position: absolute; top: 0.5rem; right: 0.5rem"
        >
          {{ getTimerTypeLabel(currentTimer?.type) }}
        </v-chip>

        <div
          class="font-weight-bold mb-4"
          style="font-size: 6rem"
        >
          {{ formatTime(timeRemaining) }}
        </div>

        <div
          class="text-grey font-weight-bold mb-4"
          style="font-size: 0.875rem"
        >
          Timer {{ currentTimerIndex + 1 }} of {{ totalTimers }}
        </div>

        <div class="mb-4">
          <v-linear-progress
            :model-value="progressPercent"
            height="8"
            class="mb-2"
          />
          <div
            class="text-grey font-weight-bold"
            style="font-size: 0.75rem"
          >
            {{ currentTimer?.duration }}s total
          </div>
        </div>
      </v-card-text>
    </v-card>

    <v-card-actions class="mb-4">
      <v-btn
        v-if="!isRunning && !isPaused"
        block
        size="large"
        color="success"
        @click="play"
      >
        <v-icon
          icon="mdi-play"
          class="mr-2"
        />
        Start
      </v-btn>
      <v-btn
        v-else-if="isRunning"
        block
        size="large"
        color="warning"
        @click="pause"
      >
        <v-icon
          icon="mdi-pause"
          class="mr-2"
        />
        Pause
      </v-btn>
      <v-btn
        v-else
        block
        size="large"
        color="info"
        @click="resume"
      >
        <v-icon
          icon="mdi-play"
          class="mr-2"
        />
        Resume
      </v-btn>
    </v-card-actions>

    <div class="button-row mb-4">
      <v-btn
        v-if="!isLastTimer"
        flex-grow
        variant="tonal"
        @click="skip"
        class="flex-1"
      >
        Skip to Next
      </v-btn>
      <v-btn
        flex-grow
        variant="tonal"
        color="error"
        @click="stop"
        class="flex-1"
      >
        Stop Workout
      </v-btn>
    </div>

    <v-card
      class="mt-4 pa-4 sequence-card"
      elevation="1"
    >
      <v-card-title class="text-h6">Workout Sequence</v-card-title>
      <div
        ref="timerListContainer"
        class="timer-list-container"
      >
        <v-list>
          <v-list-item
            v-for="(timer, index) in currentWorkout?.timers"
            :key="timer.id"
            :class="{ 'current-timer': index === currentTimerIndex }"
            :style="
              index === currentTimerIndex
                ? {
                    backgroundColor: `${getTimerColor(timer.type)}1A`,
                    borderLeftColor: getTimerColor(timer.type)
                  }
                : undefined
            "
            class="timer-list-item"
          >
            <template #prepend>
              <v-chip
                class="mr-2"
                :color="getTimerColor(timer.type)"
                :text-color="index === currentTimerIndex ? 'white' : 'white'"
                :size="index === currentTimerIndex ? 'large' : 'small'"
              >
                {{ getTimerTypeLabel(timer.type) }}
              </v-chip>
            </template>
            <v-list-item-title :class="{ 'font-weight-bold': index === currentTimerIndex }">
              {{ timer.name }}
            </v-list-item-title>
            <v-list-item-subtitle>{{ timer.duration }}s</v-list-item-subtitle>

            <template #append>
              <v-icon
                v-if="index === currentTimerIndex"
                icon="mdi-play-circle"
                :color="getTimerColor(timer.type)"
                size="large"
              />
              <span
                v-else-if="index < currentTimerIndex"
                class="text-caption text-grey"
              >
                ✓
              </span>
            </template>
          </v-list-item>
        </v-list>
      </div>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useWorkoutStore } from '@/stores/workout-store'
import type { TimerType } from '@/types/workout'
import { playStartBeep, playEndBeep, playDoubleBeep } from '@/utils/audio'
import CountdownModal from './CountdownModal.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { getTimerColor, getTimerTypeLabel } from '@/utils/timer.ts'

const store = useWorkoutStore()
const confirmDialog = ref<InstanceType<typeof ConfirmDialog>>()
const timerListContainer = ref<HTMLElement>()
const timeRemaining = ref(0)
const showCountdown = ref(true)
let animationFrameId: number | null = null

const currentSession = computed(() => store.currentSession)
const currentWorkout = computed(() => store.currentWorkout)
const currentTimer = computed(() => store.currentTimer)
const isLastTimer = computed(() => store.isLastTimer)

const currentTimerIndex = computed(() => currentSession.value?.currentTimerIndex ?? 0)
const totalTimers = computed(() => currentWorkout.value?.timers.length ?? 0)

const isRunning = computed(() => currentSession.value?.isRunning ?? false)
const isPaused = computed(() => currentSession.value?.isPaused ?? false)

const progressPercent = computed(() => {
  const duration = currentTimer.value?.duration ?? 1
  return Math.max(0, Math.min(100, (timeRemaining.value / duration) * 100))
})

const scrollToCurrentTimer = (): void => {
  nextTick(() => {
    const container = timerListContainer.value
    if (!container) return
    const currentElement = container.querySelector('.current-timer')
    if (!currentElement) return
    const offset = currentElement.getBoundingClientRect().top - container.getBoundingClientRect().top
    container.scrollTo({
      top: container.scrollTop + offset - (container.clientHeight - currentElement.clientHeight) / 2,
      behavior: 'smooth'
    })
  })
}

watch(
  () => currentTimerIndex.value,
  () => {
    scrollToCurrentTimer()
  }
)

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const updateTimer = (): void => {
  if (!currentSession.value || !currentTimer.value) return

  if (!isRunning.value) {
    timeRemaining.value = currentSession.value.timeRemaining || currentTimer.value.duration
    return
  }

  const elapsed = (Date.now() - (currentSession.value.startedAt ?? Date.now())) / 1000
  timeRemaining.value = Math.max(0, currentTimer.value.duration - elapsed)

  if (timeRemaining.value <= 0) {
    onTimerComplete()
  }

  store.updateTimeRemaining(timeRemaining.value)
}

const onTimerComplete = (): void => {
  if (!currentTimer.value) return

  if (isLastTimer.value) {
    playDoubleBeep(currentTimer.value.type as TimerType)
    store.stopWorkout()
    return
  }

  playEndBeep(currentTimer.value.type as TimerType)
  store.nextTimer()
  const nextTimer = store.currentTimer
  if (!nextTimer) return
  playStartBeep(nextTimer.type as TimerType)
  store.playTimer()
}

const onCountdownComplete = (): void => {
  showCountdown.value = false
  play()
}

const play = (): void => {
  if (!currentTimer.value) return
  store.playTimer()
  playStartBeep(currentTimer.value.type as TimerType)
}

const pause = (): void => {
  store.pauseTimer()
}

const resume = (): void => {
  store.resumeTimer()
}

const skip = (): void => {
  const wasRunning = isRunning.value
  store.nextTimer()
  if (!wasRunning) return
  const nextTimer = store.currentTimer
  if (!nextTimer) return
  playStartBeep(nextTimer.type as TimerType)
  store.playTimer()
}

const stop = (): void => {
  confirmDialog.value
    ?.show({
      title: 'Stop Workout',
      message: 'Are you sure you want to stop the workout?'
    })
    .then((confirmed) => {
      if (!confirmed) return
      store.stopWorkout()
    })
}

onMounted(() => {
  const animate = (): void => {
    updateTimer()
    animationFrameId = requestAnimationFrame(animate)
  }
  animationFrameId = requestAnimationFrame(animate)
})

onBeforeUnmount(() => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<style scoped>
.button-row {
  display: flex;
  gap: 0.5rem;
  width: 100%;
}

.flex-1 {
  flex: 1;
}

.sequence-card {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  min-height: 0;
}

.timer-list-container {
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  border-radius: 4px;
  padding: 8px 0;
}

.timer-list-item {
  margin-bottom: 8px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.timer-list-item.current-timer {
  border-left: 4px solid;
  padding-left: 12px;
}
</style>
