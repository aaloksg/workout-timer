<template>
  <div class="pa-4">
    <ConfirmDialog ref="confirmDialog" />

    <v-card
      elevation="2"
      class="mb-4"
    >
      <v-card-title class="text-h6"> Edit: {{ workout.name }} </v-card-title>

      <v-card-text>
        <v-text-field
          v-model="editedName"
          label="Workout Name"
          @keyup.enter="saveName"
        />
      </v-card-text>

      <v-card-actions>
        <v-btn
          text="Save Name"
          @click="saveName"
          color="primary"
        />
        <v-spacer />
        <v-btn
          text="Cancel"
          @click="$emit('close')"
        />
      </v-card-actions>
    </v-card>

    <v-card
      elevation="2"
      class="mb-4"
    >
      <v-card-title class="text-h6">Timers</v-card-title>

      <v-list v-if="workout.timers.length > 0">
        <v-list-item
          v-for="timer in workout.timers"
          :key="timer.id"
          class="mb-2"
        >
          <template #prepend>
            <v-chip
              :color="getTimerColor(timer.type)"
              text-color="white"
              size="small"
            >
              {{ getTimerTypeLabel(timer.type) }}
            </v-chip>
          </template>

          <v-list-item-title>{{ timer.name }}</v-list-item-title>
          <v-list-item-subtitle>{{ timer.duration }}s</v-list-item-subtitle>

          <template #append>
            <v-btn
              icon="mdi-pencil"
              variant="text"
              size="small"
              @click="editTimerId = timer.id"
            />
            <v-btn
              icon="mdi-delete"
              variant="text"
              size="small"
              color="error"
              @click="removeTimer(timer.id)"
            />
          </template>
        </v-list-item>
      </v-list>

      <v-card-text
        v-else
        class="text-center text-grey"
      >
        No timers yet. Add one below.
      </v-card-text>
    </v-card>

    <v-card
      elevation="2"
      class="mb-4"
    >
      <v-card-title class="text-h6">Add Timer</v-card-title>

      <v-card-text>
        <template v-if="newTimer">
          <v-select
            v-model="newTimer.type"
            label="Timer Type"
            :items="timerTypes"
            item-title="label"
            item-value="value"
            class="mb-3"
          />

          <v-text-field
            ref="newTimerNameRef"
            v-model="newTimer.name"
            label="Timer Name"
            placeholder="e.g., Push-ups"
            class="mb-3"
          />

          <v-text-field
            v-model.number="newTimer.duration"
            label="Duration (seconds)"
            type="number"
            min="1"
            max="3600"
          />
        </template>
        <div
          v-else
          class="d-flex ga-2 items-center w-100 justify-center"
        >
          <v-btn
            icon="mdi-timer-plus"
            variant="elevated"
            :color="getTimerColor('setup')"
            @click="initTimer('setup')"
          />
          <v-btn
            icon="mdi-timer-plus"
            variant="elevated"
            :color="getTimerColor('effort')"
            @click="initTimer('effort')"
          />
          <v-btn
            icon="mdi-timer-plus"
            variant="elevated"
            :color="getTimerColor('rest')"
            @click="initTimer('rest')"
          />
        </div>
      </v-card-text>

      <v-card-actions>
        <div
          v-if="newTimer"
          class="w-100 d-flex items-center ga-2"
        >
          <v-btn
            class="flex-grow-1"
            variant="flat"
            color="primary"
            @click="addTimer"
            :disabled="!newTimer?.name.trim() || newTimer.duration < 1"
          >
            Add Timer
          </v-btn>
          <v-btn
            class="flex-grow-1"
            variant="flat"
            color="error"
            @click="cancelAddTimer"
          >
            Cancel
          </v-btn>
        </div>
      </v-card-actions>
    </v-card>

    <TimerEditDialog
      v-if="editingTimer"
      :timer="editingTimer"
      :workout-id="workout.id"
      @close="editTimerId = null"
      @save="editTimerId = null"
    />

    <v-card-actions class="mt-4">
      <v-spacer />
      <v-btn
        text="Done"
        @click="$emit('save')"
        color="success"
      />
    </v-card-actions>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue'
import { useWorkoutStore } from '@/stores/workout-store'
import type { Workout, TimerType, NewTimer } from '@/types/workout'
import TimerEditDialog from './TimerEditDialog.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { VTextField } from 'vuetify/components'

const props = defineProps<{
  workout: Workout
}>()

const emit = defineEmits<{
  close: []
  save: []
}>()

const store = useWorkoutStore()
const confirmDialog = ref<InstanceType<typeof ConfirmDialog>>()
const newTimerNameRef = ref<InstanceType<typeof VTextField>>()
const editedName = ref(props.workout.name)
const editTimerId = ref<string | null>(null)

const DEFAULT_DURATION: Record<TimerType, number> = {
  setup: 5,
  rest: 30,
  effort: 30
}

const makeDefaultTimer = (type: TimerType): NewTimer => ({
  type,
  name: type === 'rest' ? 'Rest' : '',
  duration: DEFAULT_DURATION[type]
})

const newTimer = ref<NewTimer | undefined>()

const timerTypes = [
  { label: 'Setup', value: 'setup' as TimerType },
  { label: 'Rest', value: 'rest' as TimerType },
  { label: 'Effort', value: 'effort' as TimerType }
]

const editingTimer = computed(() => {
  if (!editTimerId.value) return null
  return props.workout.timers.find((t) => t.id === editTimerId.value)
})

const getTimerColor = (type: TimerType): string => {
  const colors: Record<TimerType, string> = {
    setup: '#2196F3',
    rest: '#4CAF50',
    effort: '#FF9800'
  }
  return colors[type]
}

const getTimerTypeLabel = (type: TimerType): string => {
  const labels: Record<TimerType, string> = {
    setup: 'Setup',
    rest: 'Rest',
    effort: 'Effort'
  }
  return labels[type]
}

const saveName = (): void => {
  store.updateWorkoutName(props.workout.id, editedName.value)
}

const initTimer = (type: TimerType): void => {
  newTimer.value = makeDefaultTimer(type)
  nextTick(() => {
    newTimerNameRef.value?.focus()
  })
}

const cancelAddTimer = (): void => {
  newTimer.value = undefined
}

const addTimer = (): void => {
  if (!newTimer.value?.name.trim() || newTimer.value?.duration < 1) return
  store.addTimer(props.workout.id, newTimer.value.type, newTimer.value.name, newTimer.value.duration)
  cancelAddTimer()
}

const removeTimer = (id: string): void => {
  confirmDialog.value
    ?.show({
      title: 'Remove Timer',
      message: 'Are you sure you want to remove this timer?'
    })
    .then((confirmed) => {
      if (!confirmed) return
      store.removeTimer(props.workout.id, id)
    })
}
</script>
