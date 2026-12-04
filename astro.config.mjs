import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://javierms.dev',
  base: '/',

  // Las URLs de Jekyll cambian al pasar los posts a /dev/.
  // En salida estática Astro genera una página de redirección por cada una.
  redirects: {
    '/2024/04/07/Sintaxis-de-Markdown.html': '/dev/sintaxis-de-markdown/',
    '/2025/01/18/Sobrecarga-de-operadores-en-C++.html':
      '/dev/sobrecarga-de-operadores-en-cpp/',
    // El antiguo índice del blog pasa a ser el espacio personal.
    '/blog.html': '/blog/',
  },
});
