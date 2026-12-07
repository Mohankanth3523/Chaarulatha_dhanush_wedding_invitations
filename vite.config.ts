import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Writes the site's public address into the link-preview tags (WhatsApp needs an absolute image URL). */
function siteUrl(url: string): Plugin {
  return { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url.replace(/\/$/, '')) }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), siteUrl(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL ?? 'https://chaarulatha_dhanush_wedding_invitations.pages.dev')],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // The whole invitation is one page (~160 kB gzipped); the design preview is split off.
  build: { chunkSizeWarningLimit: 600 },
  server: { host: true, port: 5173 },
}))
