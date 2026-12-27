import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Keep assets beside index.html on both GitHub Pages and a local preview.
  base: './',
  plugins: [react()],
});
