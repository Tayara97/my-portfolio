// import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(),  tailwindcss(),],
// })
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(),  tailwindcss(),],
  build: {
    minify: 'esbuild', // Use fast minifier (default)
    cssCodeSplit: true, // Split big CSS into separate files
    sourcemap: false, // No need to generate debug maps for production
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor code into its own chunk
          react: ['react', 'react-dom'],
        },
      },
    },
    chunkSizeWarningLimit: 1000, // Optional: Increase warning limit to 1MB
  },
});