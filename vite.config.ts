import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The same bundle can live at the domain root or under any Pages repository name.
  base: './',
  plugins: [
    react(),
    {
      name: 'static-site-security',
      apply: 'build',
      transformIndexHtml() {
        // Pages doesn't serve our nginx.conf. Keep this ahead of the generated scripts.
        return [{
          tag: 'meta',
          injectTo: 'head-prepend',
          attrs: {
            'http-equiv': 'Content-Security-Policy',
            content: "default-src 'self'; base-uri 'none'; object-src 'none'; form-action 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:",
          },
        }];
      },
    },
  ],
});
