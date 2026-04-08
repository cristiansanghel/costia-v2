import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@costia/types': path.resolve(__dirname, '../../packages/types/src/index.ts'),
      '@costia/core': path.resolve(__dirname, '../../packages/core/src/index.ts'),
      '@costia/utils': path.resolve(__dirname, '../../packages/utils/src/index.ts'),
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: 'http://backend:3000',
        changeOrigin: true,
        secure: false
      }
    }
  }
});
