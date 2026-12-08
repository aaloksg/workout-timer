import router from '../router'
import { createPinia } from 'pinia'

/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

import type { App } from 'vue'

import vuetify from './vuetify'

export function registerPlugins(app: App) {
  app.use(vuetify)
  app.use(createPinia())
  app.use(router)
}
