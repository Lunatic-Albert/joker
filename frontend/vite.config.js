import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3005,
    open: true, // 서버 시작 시 브라우저 자동 오픈
  }
})