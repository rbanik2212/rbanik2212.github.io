import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base works for GitHub Pages at either
// https://<user>.github.io/ or https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: './',
})
