import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work on GitHub Pages whatever the repo is called
// (username.github.io or username.github.io/portfolio).
export default defineConfig({
  plugins: [react()],
  base: './',
})
