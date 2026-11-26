import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Splits third-party code into a few stable chunks (React, HeroUI + its helpers, everything else).
const chunkFor = (id) => {
  if (!id.includes('node_modules')) return undefined;
  if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react';
  if (/@heroui|@react-aria|@react-stately|@react-types|@internationalized|framer-motion|tailwind-variants/.test(id)) return 'ui';
  return 'vendor';
};

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000', '/uploads': 'http://localhost:5000' } },
  build: { rollupOptions: { output: { manualChunks: chunkFor } } },
});
