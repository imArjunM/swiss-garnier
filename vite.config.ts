import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`          → production build (code-split, BrowserRouter, deploy to any static host)
// `npm run build:preview`  → single self-contained HTML file (HashRouter) for offline review
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'preview' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'preview' ? 'dist-preview' : 'dist',
    target: 'es2020',
    chunkSizeWarningLimit: 600,
    cssCodeSplit: mode !== 'preview',
    assetsInlineLimit: mode === 'preview' ? 100_000_000 : 4096,
    rollupOptions: mode === 'preview' ? {} : {
      output: { manualChunks: { three: ['three'], gsap: ['gsap'], react: ['react', 'react-dom', 'react-router-dom'] } },
    },
  },
}));
