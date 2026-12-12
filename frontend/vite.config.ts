import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // 固定用 IPv4，不然 Windows 上可能只聽 [::1]，部分瀏覽器開 localhost 會連不到
    host: '127.0.0.1',
    // 開發時把 /api 轉給本機的 FastAPI，前端不用處理 CORS
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
})
