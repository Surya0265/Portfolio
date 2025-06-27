import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Set base path for GitHub Pages deployment
  base: command === 'build' ? '/Portfolio Suryaprakash B/' : '/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
