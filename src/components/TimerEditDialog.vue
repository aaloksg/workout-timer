<template>
  <v-dialog
    v-model="isOpen"
    max-width="500"
  >
    <v-card>
      <v-card-title>Edit Timer: {{ timer.name }}</v-card-title>

      <v-card-text>
        <v-text-field
          v-model="editedName"
          label="Timer Name"
          class="mb-3"
        />

        <v-text-field
          v-model.number="editedDuration"
          label="Duration (seconds)"
          type="number"
          min="1"
          max="3600"
        />
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn
          text="Cancel"
          @click="close"
        />
        <v-btn
          text="Save"
          color="primary"
          @click="save"
          :disabled="!editedName.trim() || editedDuration < 1"
        />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'
  import { useWorkoutStore } from '@/stores/workout-store'
  import type { Timer } from '@/types/workout'

  const props = defineProps<{
    timer: Timer
    workoutId: string
  }>()

  const emit = defineEmits<{
    close: []
    save: []
  }>()

  const store = useWorkoutStore()
  const isOpen = ref(true)
  const editedName = ref(props.timer.name)
  const editedDuration = ref(props.timer.duration)

  function close(): void {
    isOpen.value = false
    emit('close')
  }

  function save(): void {
    if (!editedName.value.trim() || editedDuration.value < 1) return
    store.updateTimer(props.workoutId, props.timer.id, editedName.value, editedDuration.value)
    isOpen.value = false
    emit('save')
  }
</script>
