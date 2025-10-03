import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue' // если не Vue — уберите/замените

export default defineConfig({
  base: '/vue-test16/', // важно для GitHub Pages в подпапке
   plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})