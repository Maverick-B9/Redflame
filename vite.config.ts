import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  clearScreen: false,
  envPrefix: ['VITE_', 'NEXT_PUBLIC_', 'CATALOG_', 'SHOPIFY_'],
  server: {
    host: true,
    port: 5173,
  },
  plugins: [react()],
});
