import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  server: {
    // Proxy API calls during local development to the backend on port 4000
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
})
