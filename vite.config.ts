import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Memuat environment variables dari file .env (jika ada) atau system environment
  // Fix: Cast process to any to avoid "Property 'cwd' does not exist on type 'Process'" error
  const env = loadEnv(mode, (process as any).cwd(), '');

  return {
    plugins: [react()],
    define: {
      // Mengganti process.env.API_KEY di kode dengan nilai sebenarnya saat build
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
    },
  };
});