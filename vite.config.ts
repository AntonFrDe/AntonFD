import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.VERCEL ? '/' : '/AntonFD/', // Vercel sert à la racine, GitHub Pages sous /<repo>/
  plugins: [react(), tailwindcss()],
})
