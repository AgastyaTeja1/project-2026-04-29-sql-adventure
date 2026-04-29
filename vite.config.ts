import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['sql.js'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'sql-js': ['sql.js'],
          'codemirror': ['@uiw/react-codemirror', '@codemirror/lang-sql'],
          'framer': ['framer-motion'],
        },
      },
    },
  },
})
