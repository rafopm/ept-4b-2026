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
        rewrite: (path) => path.replace(/^\/api/, '/macros/s/AKfycbzEqMWUserTEQ-0MQr21zrRMC68Hq0FGeQ5EE9MIDQO-7S2fuYTsMcpHeqwtdjT0Cs/exec'),
      },
    },
  },
})
