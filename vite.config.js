import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const entry = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        lab: entry('./index.html'),
        browser: entry('./browser/index.html'),
        browserEn: entry('./browser/en/index.html'),
      },
    },
  },
})
