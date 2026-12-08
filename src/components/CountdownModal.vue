<template>
  <v-dialog v-model="isOpen" persistent max-width="300">
    <v-card class="text-center pa-8">
      <v-card-text>
        <div class="countdown-container">
          <div v-if="countdown > 0" class="countdown-number" :key="countdown">
            {{ countdown }}
          </div>
          <div v-else class="countdown-number countdown-go">GO!</div>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits<{
  'countdown-complete': []
}>()

const isOpen = ref(true)
const countdown = ref(3)

onMounted(() => {
  const interval = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(interval)
      isOpen.value = false
      setTimeout(() => {
        emit('countdown-complete')
      }, 300)
    }
  }, 1000)
})
</script>

<style scoped>
.countdown-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.countdown-number {
  font-size: 120px;
  font-weight: 900;
  color: #1976d2;
  animation: countdownShrink 1s ease-out forwards;
}

.countdown-go {
  font-size: 60px;
  color: #4caf50;
  animation: countdownShrink 1s ease-out forwards;
}

@keyframes countdownShrink {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(0.3);
    opacity: 0;
  }
}
</style>
