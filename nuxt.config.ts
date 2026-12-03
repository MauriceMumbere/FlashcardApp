// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  alias: {
    '@components': fileURLToPath(new URL('./app/components', import.meta.url)),
    '@composables': fileURLToPath(new URL('./app/composables', import.meta.url)),
    '@utils': fileURLToPath(new URL('./app/utils', import.meta.url)),
    '@server': fileURLToPath(new URL('./server', import.meta.url)),
    '@db': fileURLToPath(new URL('./server/db', import.meta.url)),
    '@types': fileURLToPath(new URL('./shared/types', import.meta.url)),
    '@errors': fileURLToPath(new URL('./shared/errors', import.meta.url)),
  }
})
