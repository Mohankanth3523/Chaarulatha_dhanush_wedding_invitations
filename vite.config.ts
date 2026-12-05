import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // The whole invitation is one page (~160 kB gzipped); the design preview is split off.
  build: { chunkSizeWarningLimit: 600 },
  server: { host: true, port: 5173 },
})
