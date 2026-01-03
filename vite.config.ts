import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Menggunakan stringify agar variabel dibaca sebagai literal string di browser
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || '')
  }
});