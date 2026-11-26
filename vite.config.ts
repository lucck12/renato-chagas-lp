import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seoPlugin } from './seo-plugin'

// `vite build --mode single` embute as imagens no JS (usado para gerar a prévia em arquivo único).
export default defineConfig(({ mode }) => ({
  plugins: [react(), seoPlugin()],
  build: { assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096 },
}))
