import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { y2kEmojiPlugin } from './src/lib/y2k-emoji-plugin.mjs';

export default defineConfig({
  site: 'https://javierms.dev',
  base: '/',

  integrations: [
    sitemap({
      // Las páginas de redirección de las URLs antiguas de Jekyll no deben
      // indexarse: el destino ya está en el sitemap.
      filter: (page) =>
        !/\/\d{4}\/\d{2}\/\d{2}\//.test(page) && !page.includes('/blog.html'),
    }),
  ],

  // Las URLs de Jekyll cambian al pasar los posts a /dev/.
  // En salida estática Astro genera una página de redirección por cada una.
  redirects: {
    '/2024/04/07/Sintaxis-de-Markdown.html': '/dev/sintaxis-de-markdown/',
    '/2025/01/18/Sobrecarga-de-operadores-en-C++.html':
      '/dev/sobrecarga-de-operadores-en-cpp/',
    // El antiguo índice del blog pasa a ser el espacio personal.
    '/blog.html': '/blog/',
  },

  vite: {
    build: {
      // Sin esto, el minificador compila las media queries a sintaxis de rango
      // de Media Queries L4 — "@media (width<=720px)" — que Safari solo entiende
      // desde 16.4. En navegadores anteriores la regla se ignora por completo y
      // el menú móvil se rompe. Fijando un target antiguo se emite max-width.
      cssTarget: ['safari15', 'chrome95', 'firefox95', 'edge95'],
    },
  },

  markdown: {
    processor: satteri({
      // Y2K pixel-art emojis in Markdown.
      mdastPlugins: [y2kEmojiPlugin],
    }),
    shikiConfig: {
      // Dos temas: Shiki emite variables CSS y el tema sigue al del sitio.
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
    },
  },
});
