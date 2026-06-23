// =============================================================
// vite.config.js — Vite configuration for the React frontend
// The proxy setting forwards /api requests to the Express backend
// so we don't get CORS errors during development inside Docker
// =============================================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',   // Required for Docker — listen on all interfaces
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://backend:3000',  // 'backend' = Docker service name
        changeOrigin: true,
      },
    },
  },
});
