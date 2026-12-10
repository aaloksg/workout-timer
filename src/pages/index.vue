<template>
  <v-container
    class="fill-height"
    :class="{ 'py-0': store.currentSession }"
    max-width="600"
  >
    <v-responsive
      class="mx-auto"
      max-width="600"
    >
      <ConfirmDialog ref="confirmDialog" />

      <div
        v-if="!store.currentSession"
        class="mt-4"
      >
        <v-card
          class="pa-4 mb-4"
          elevation="2"
        >
          <v-card-title class="text-h5"> Workout Timer </v-card-title>
          <v-card-subtitle> Create and save workout sequences </v-card-subtitle>
        </v-card>

        <v-expansion-panels
          v-model="expandNewWorkout"
          class="mb-4"
        >
          <v-expansion-panel
            title="New Workout"
            value="new-workout-panel"
          >
            <template #text>
              <v-text-field
                ref="workoutNameInputRef"
                v-model="newWorkoutName"
                label="Workout Name"
                placeholder="e.g., Pushups & Hold"
                @keyup.enter="createWorkout"
                hide-details
                class="mb-4"
              />
              <v-btn
                block
                color="primary"
                @click="createWorkout"
                :disabled="!newWorkoutName.trim()"
              >
                Create Workout
              </v-btn>
            </template>
          </v-expansion-panel>
        </v-expansion-panels>

        <v-card
          class="pa-4"
          elevation="2"
        >
          <v-card-title class="text-h6">Your Workouts</v-card-title>
          <div
            v-if="!store.hasWorkouts"
            class="text-center py-8"
          >
            <v-icon
              icon="mdi-dumbbell-off"
              size="48"
              class="text-grey mb-4"
            />
            <p class="text-body-2 text-grey mb-4">There are currently no saved workouts yet</p>
            <v-btn
              color="primary"
              @click="focusCreateForm"
            >
              Create One Now
            </v-btn>
          </div>
          <v-list v-else>
            <v-list-item
              v-for="workout in store.workouts"
              :key="workout.id"
              class="mb-2"
            >
              <template #prepend>
                <v-icon icon="mdi-dumbbell" />
              </template>
              <v-list-item-title>{{ workout.name }}</v-list-item-title>
              <v-list-item-subtitle>
                {{ workout.timers.length }} timer{{ workout.timers.length !== 1 ? 's' : '' }}
              </v-list-item-subtitle>

              <template #append>
                <v-btn
                  icon="mdi-pencil"
                  variant="text"
                  size="small"
                  @click="editingWorkoutId = workout.id"
                />
                <v-btn
                  icon="mdi-play"
                  variant="text"
                  size="small"
                  color="success"
                  @click="startWorkout(workout.id)"
                  :disabled="workout.timers.length === 0"
                />
                <v-btn
                  icon="mdi-delete"
                  variant="text"
                  size="small"
                  color="error"
                  @click="deleteWorkout(workout.id)"
                />
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <WorkoutEditor
          v-if="editingWorkout"
          :workout="editingWorkout"
          @close="editingWorkoutId = null"
          @save="editingWorkoutId = null"
        />

        <div class="mt-6 text-center">
          <p class="text-subtitle-2 text-grey opacity-70">v{{ appVersion }}</p>
        </div>
      </div>

      <div v-else>
        <WorkoutTimer />
      </div>
    </v-responsive>
  </v-container>
</template>

<script lang="ts" setup>
import { ref, computed, nextTick } from 'vue'
import { useWorkoutStore } from '@/stores/workout-store'
import WorkoutEditor from '@/components/WorkoutEditor.vue'
import WorkoutTimer from '@/components/WorkoutTimer.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { VTextField } from 'vuetify/components'

const appVersion = __APP_VERSION__

const store = useWorkoutStore()
const confirmDialog = ref<InstanceType<typeof ConfirmDialog>>()
const workoutNameInputRef = ref<InstanceType<typeof VTextField>>()
const newWorkoutName = ref('')
const editingWorkoutId = ref<string | null>(null)
const expandNewWorkout = ref(store.hasWorkouts ? [] : ['new-workout-panel'])

const editingWorkout = computed(() => {
  if (!editingWorkoutId.value) return null
  return store.workouts.find((w) => w.id === editingWorkoutId.value)
})

const createWorkout = (): void => {
  if (!newWorkoutName.value.trim()) return
  store.createWorkout(newWorkoutName.value)
  newWorkoutName.value = ''
  expandNewWorkout.value = []
}

const startWorkout = (id: string): void => {
  store.startWorkout(id)
}

const deleteWorkout = (id: string): void => {
  confirmDialog.value
    ?.show({
      title: 'Delete Workout',
      message: 'Are you sure you want to delete this workout? This action cannot be undone.'
    })
    .then((confirmed) => {
      if (!confirmed) return
      store.deleteWorkout(id)
    })
}

const focusCreateForm = (): void => {
  expandNewWorkout.value = ['new-workout-panel']
  nextTick(() => workoutNameInputRef.value?.focus())
}
</script>
