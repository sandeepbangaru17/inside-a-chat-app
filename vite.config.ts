import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on GitHub Pages under any repo name.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // React changes rarely; a separate chunk stays cached across course updates.
        manualChunks: { react: ['react', 'react-dom'] },
      },
    },
  },
})
