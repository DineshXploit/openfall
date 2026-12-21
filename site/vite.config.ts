import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://abhishek764.github.io/openfall/
export default defineConfig({
  base: '/openfall/',
  plugins: [react()],
})
