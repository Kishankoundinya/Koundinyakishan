import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
  plugins: [tailwindcss(), react()],
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
=======
  plugins: [tailwindcss(),react()],
>>>>>>> origin/main
})
