import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths so the production build also works when served
  // from a subpath (e.g. GitHub Pages at /pinpack-studio/).
  base: './',
  plugins: [react()],
});
