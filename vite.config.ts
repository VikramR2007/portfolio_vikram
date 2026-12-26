import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  base: './',
  plugins: [react(),tailwindcss(),{
    // Single bundle can also be opened locally after unzipping on another computer.
    name: 'offline-preview',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace('type="module" crossorigin', 'defer').replace('rel="stylesheet" crossorigin', 'rel="stylesheet"')
    }
  }],
  build: { assetsDir: '.', assetsInlineLimit: 0, rollupOptions: {output: {
    format:'iife', inlineDynamicImports:true, entryFileNames:'portfolio-[hash].js', assetFileNames:'[name][extname]'
  }}}
})
