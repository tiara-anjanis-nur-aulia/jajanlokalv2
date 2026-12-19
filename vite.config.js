import { defineConfig } from 'vite';
import { resolve } from 'path';
import { cpSync, existsSync } from 'fs';

function copyStaticDirs() {
  return {
    name: 'copy-static-dirs',
    closeBundle() {
      for (const dir of ['assets', 'data', 'js']) {
        const src = resolve(__dirname, dir);
        const dest = resolve(__dirname, 'dist', dir);
        if (existsSync(src)) {
          cpSync(src, dest, { recursive: true });
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [copyStaticDirs()],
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