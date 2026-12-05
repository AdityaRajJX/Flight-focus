import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages under https://<user>.github.io/<repo>/, build with:
//   VITE_BASE=/<repo>/ npm run build
// (PowerShell: $env:VITE_BASE="/<repo>/"; npm run build)
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const base = process.env.VITE_BASE || env.VITE_BASE || '/'

  return {
    base,
    plugins: [react()],
  }
})
