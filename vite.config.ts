import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.ICP_FILING': JSON.stringify(process.env.ICP_FILING ?? ''),
  },
})
