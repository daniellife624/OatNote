import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // 開發時把 /api 轉給本機的 FastAPI，前端不用處理 CORS
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
