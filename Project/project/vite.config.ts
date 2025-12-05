import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Set base path for GitHub Pages deployment
  base: command === 'build' ? '/Portfolio/' : '/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
