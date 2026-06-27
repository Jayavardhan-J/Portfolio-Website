import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    // 5173/5174 are used by the TradePro app (whose service worker also
    // hijacks 5173); use a distinct port to avoid the collision.
    port: 5180,
  },
})
