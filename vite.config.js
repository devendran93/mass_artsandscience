import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  base: "/mass_artsandscience2",
  resolve: {
    alias: {
      '@components': '/src/components',
      '@pages': '/src/pages',
      '@': path.resolve(__dirname, './src'),
    },
  },
    test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js'
  }
});
