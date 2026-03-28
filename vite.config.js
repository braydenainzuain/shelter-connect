// ── vite.config.js ────────────────────────────────────────
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()] })


// ── tailwind.config.js ────────────────────────────────────
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#185FA5', light: '#E6F1FB', dark: '#0C447C' },
        success: { DEFAULT: '#3B6D11', light: '#EAF3DE' },
        warn: { DEFAULT: '#854F0B', light: '#FAEEDA' },
      },
    },
  },
  plugins: [],
}


// ── postcss.config.js ─────────────────────────────────────
export default {
  plugins: { tailwindcss: {}, autoprefixer: {} },
}
