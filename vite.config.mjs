import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/get-quotes/',
  server: {
    proxy: {
      '/api': {
        target: 'https://zenquotes.io',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        secure: false
      },
      '/advice': {
        target: 'https://api.adviceslip.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/advice/, '')
      }
    }
  }
})