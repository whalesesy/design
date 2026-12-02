import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'esbuild',
    cssMinify: true,
    sourcemap: true,
    target: 'es2020'
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8787'
    }
  }
})