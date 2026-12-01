// @ts-check
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';

// Sitio 100 % estático: `astro build` genera HTML, CSS y recursos en `dist/`.
export default defineConfig({
  output: 'static',

  vite: {
    css: {
      // PostCSS en línea y vacío: el proyecto no usa plugins de PostCSS, y así
      // Vite no busca un archivo de configuración fuera de la carpeta del proyecto.
      postcss: {},
    },
  },

  adapter: vercel(),
});