import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/AntonFD/', // GitHub Pages sert le site sous /<nom-du-repo>/
  plugins: [react(), tailwindcss()],
})
