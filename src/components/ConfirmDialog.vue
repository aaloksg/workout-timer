<template>
  <v-dialog
    v-model="isOpen"
    max-width="400"
  >
    <v-card>
      <v-card-title class="text-h6">
        {{ title }}
      </v-card-title>

      <v-card-text>
        {{ message }}
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn
          text="Cancel"
          variant="text"
          @click="onCancel"
        />
        <v-btn
          text="Confirm"
          color="error"
          @click="onConfirm"
        />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'

  interface ConfirmOptions {
    title: string
    message: string
  }

  const isOpen = ref(false)
  const title = ref('')
  const message = ref('')
  let resolveCallback: ((confirmed: boolean) => void) | null = null

  const show = (options: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      title.value = options.title
      message.value = options.message
      resolveCallback = resolve
      isOpen.value = true
    })
  }

  const onConfirm = (): void => {
    isOpen.value = false
    if (!resolveCallback) return
    resolveCallback(true)
    resolveCallback = null
  }

  const onCancel = (): void => {
    isOpen.value = false
    if (!resolveCallback) return
    resolveCallback(false)
    resolveCallback = null
  }

  defineExpose({
    show,
  })
</script>
