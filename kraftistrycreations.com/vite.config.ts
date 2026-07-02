import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { ViteWebfontDownload } from 'vite-plugin-webfont-dl';
import vuetify from 'vite-plugin-vuetify'
import path from 'path';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Example for Fluent UI
          isCustomElement: (tag) => tag.startsWith("fluent-"),
          // Example for Swiper
          // isCustomElement: (tag) => tag.includes("swiper"),
        },
      },
    }),
    ViteWebfontDownload([
      'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap',
      'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap',
      'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Italiana&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap'
    ]),
    vuetify({ autoImport: true }), // The plugin handles auto imports
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '~bootstrap': path.resolve(__dirname, 'node_modules/bootstrap')
    }
  },
  server: {
    proxy: {
      // Proxy requests starting with '/api' to Etsy
      '/api': {
        target: 'https://etsy.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/db': {
        target: 'http://localhost:8888/krafistrycreations/endpoints', // Apache local URL
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/db/, '')
      }
    },
    // proxy: {
    //   '/api/etsy': {
    //     target: 'https://api.etsy.com/v3',
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api\/etsy/, ''),
    //     headers: {
    //       'x-api-key': process.env.VITE_ETSY_API_KEY // Kept in .env
    //     }
    //   }
    // }
  },
  // css: {
  //   preprocessorOptions: {
  //     scss: {
  //       api: 'modern-compiler'
  //     }
  //   }
  // },
});