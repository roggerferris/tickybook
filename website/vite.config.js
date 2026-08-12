import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Defaults to "/" for Hostinger (served at the domain root). The GitHub
  // Pages workflow overrides this to "/tickybook/" since project sites are
  // served under a subpath.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
