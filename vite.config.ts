import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is the folder the site is served from. The GitHub Pages workflow sets it
// to /GameVault-Landing/ (pj-samuels.github.io/GameVault-Landing/). Locally, and once
// a custom domain is added, it is unset and the site lives at /.
export default defineConfig(({ mode }) => ({
  base: loadEnv(mode, '.', '').BASE_PATH || '/',
  plugins: [react()],
  server: { port: 5174 },
}))
