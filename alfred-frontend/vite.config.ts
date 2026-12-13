import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const target = env.PROXY_TARGET || 'http://localhost:4000';
  return {
    plugins: [react(), tailwindcss()],
    // In development the browser talks to Vite, and Vite forwards to the backend.
    // Same origin => no CORS problems, also when you open the app from your phone.
    server: { proxy: { '/api': target, '/health': target } },
  };
});
