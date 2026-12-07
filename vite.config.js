import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 3000,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        tentangKami: resolve(__dirname, 'tentang-kami.html'),
        menuProduk: resolve(__dirname, 'menu-produk.html'),
        artikel: resolve(__dirname, 'artikel.html'),
        artikelDetail: resolve(__dirname, 'artikel-detail.html'),
        kontakKami: resolve(__dirname, 'kontak-kami.html')
      }
    }
  }
});