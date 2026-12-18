import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project-site path. Keep this in sync with the repository name.
export default defineConfig({
  base: '/thirdeye-interior/',
  plugins: [react()],
});
