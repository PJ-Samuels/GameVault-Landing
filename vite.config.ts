import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is the folder the site is served from. Unset (the default) means /,
// which is right for the custom domain gamevaultapp.net and for local dev.
export default defineConfig(({ mode }) => ({
  base: loadEnv(mode, '.', '').BASE_PATH || '/',
  plugins: [react()],
  server: { port: 5174 },
}))
