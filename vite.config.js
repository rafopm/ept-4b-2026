import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/ept-4b-2026/',
  server: {
    proxy: {
      '/api': {
        target: 'https://script.google.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/macros/s/AKfycbz3sUI8Sjlly4Ik4UR9-rOQlPEDUT9LW6XucvH6pyEeUCOKMFWX765_aicUjeP9CA_w/exec'),
      },
    },
  },
})
