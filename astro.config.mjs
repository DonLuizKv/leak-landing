// @ts-check
import { defineConfig } from 'astro/config';

// Sitio 100 % estático: `astro build` genera HTML, CSS y recursos en `dist/`.
export default defineConfig({
  output: 'static',
});
