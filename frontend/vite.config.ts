import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
  manifest:false,
  includeAssets: [
    'favicon.svg',
    'favicon.ico',
    'robots.txt',
    'apple-touch-icon.png'
  ],
  devOptions: {
    enabled: true,
    type: 'module',
  },
  registerType: 'autoUpdate',
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,jpg,gif}'],
    cleanupOutdatedCaches: true,
  },
  injectRegister: 'auto',
}),
  ],
  server: {
    allowedHosts: ['5e367fe6df25.ngrok-free.app'],
  },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
