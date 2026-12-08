<template>
  <div class="pa-4">
    <ConfirmDialog ref="confirmDialog" />

    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-h6">
        Edit: {{ workout.name }}
      </v-card-title>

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

    <v-card elevation="2" class="mb-4">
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

      <v-card-text v-else class="text-center text-grey">
        No timers yet. Add one below.
      </v-card-text>
    </v-card>

    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-h6">Add Timer</v-card-title>

      <v-card-text>
        <v-select
          v-model="newTimer.type"
          label="Timer Type"
          :items="timerTypes"
          item-title="label"
          item-value="value"
          class="mb-3"
        />

        <v-text-field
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
      </v-card-text>

      <v-card-actions>
        <v-btn
          block
          color="primary"
          @click="addTimer"
          :disabled="!newTimer.name.trim() || newTimer.duration < 1"
        >
          Add Timer
        </v-btn>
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
  import { ref, computed, watch } from 'vue'
  import { useWorkoutStore } from '@/stores/workout-store'
  import type { Workout, TimerType } from '@/types/workout'
  import TimerEditDialog from './TimerEditDialog.vue'
  import ConfirmDialog from './ConfirmDialog.vue'

  const props = defineProps<{
    workout: Workout
  }>()

  const emit = defineEmits<{
    close: []
    save: []
  }>()

  const store = useWorkoutStore()
  const confirmDialog = ref<InstanceType<typeof ConfirmDialog>>()
  const editedName = ref(props.workout.name)
  const editTimerId = ref<string | null>(null)
  const newTimer = ref({
    type: 'effort' as TimerType,
    name: '',
    duration: 30,
  })

  const timerTypes = [
    { label: 'Setup', value: 'setup' as TimerType },
    { label: 'Rest', value: 'rest' as TimerType },
    { label: 'Effort', value: 'effort' as TimerType },
  ]

  const editingTimer = computed(() => {
    if (!editTimerId.value) return null
    return props.workout.timers.find((t) => t.id === editTimerId.value)
  })

  // Watch for timer type changes and update default duration accordingly
  watch(
    () => newTimer.value.type,
    (type) => {
      newTimer.value.duration = type === 'setup' ? 5 : 30
    },
  )

  const getTimerColor = (type: TimerType): string => {
    const colors: Record<TimerType, string> = {
      setup: '#2196F3',
      rest: '#4CAF50',
      effort: '#FF9800',
    }
    return colors[type]
  }

  const getTimerTypeLabel = (type: TimerType): string => {
    const labels: Record<TimerType, string> = {
      setup: 'Setup',
      rest: 'Rest',
      effort: 'Effort',
    }
    return labels[type]
  }

  const saveName = (): void => {
    store.updateWorkoutName(props.workout.id, editedName.value)
  }

  const addTimer = (): void => {
    if (!newTimer.value.name.trim() || newTimer.value.duration < 1) return
    store.addTimer(
      props.workout.id,
      newTimer.value.type,
      newTimer.value.name,
      newTimer.value.duration,
    )
    newTimer.value = {
      type: 'effort',
      name: '',
      duration: 30,
    }
  }

  const removeTimer = (id: string): void => {
    confirmDialog.value?.show({
      title: 'Remove Timer',
      message: 'Are you sure you want to remove this timer?',
    }).then((confirmed) => {
      if (!confirmed) return
      store.removeTimer(props.workout.id, id)
    })
  }
</script>
