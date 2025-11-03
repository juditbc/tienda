import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { createRouter } from './router'

import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/main.css'

// SSR requires a fresh app instance per request, so we export a function
// that creates a fresh app instance.
export function createApp() {
  const app = createSSRApp(App)
  const pinia = createPinia()
  app.use(pinia)
  const router = createRouter()
  app.use(router)
  return { app, router, pinia }
}