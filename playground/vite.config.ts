import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pieceIcons } from '../scripts/piece-icons'

export default defineConfig({
  root: resolve(__dirname),
  plugins: [react(), tailwindcss(), pieceIcons(resolve(__dirname, '..'))],
  resolve: {
    alias: {
      '@': resolve(__dirname, '../src'),
    },
  },
  server: {
    port: 4400,
    open: false,
  },
})
