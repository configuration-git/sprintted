import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
   plugins: [react()],
  base: '/<sprintted>/', // Replace <repo-name> with your exact GitHub repository name
  build: {
    outDir: 'docs',
  },
})
