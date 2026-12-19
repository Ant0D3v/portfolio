import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Se rinomini il repository in "Ant0D3v.github.io", usa base: '/'
  // e aggiorna gli indirizzi in index.html ed en/index.html.
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: { input: ['index.html', 'en/index.html'] },
  },
});
