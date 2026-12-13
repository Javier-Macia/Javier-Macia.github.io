/* Registro de iconos. Única fuente de verdad.
   Añadir un icono = una línea aquí + `npm run icons`.
   Los SVG se copian a src/icons/ y se incrustan en el HTML en tiempo de build:
   cero peticiones de red, cero CDN, cero fuente de iconos que cargar.

   material = Material Symbols Outlined (Apache-2.0), viewBox 0 -960 960 960
   brand    = Simple Icons (CC0), viewBox 0 0 24 24, marcas reales de producto
   extra    = Bootstrap Icons (MIT), viewBox 0 0 16 16. Solo para marcas que las
              dos fuentes anteriores no traen, como LinkedIn (Simple Icons la
              retiró por petición legal). No es un juego de iconos alternativo.
   Related: @scripts/sync-icons.mjs, @src/components/Icon.astro */

export const MATERIAL_ICONS = {
  // Navegación y acciones
  home: 'explore',
  cv: 'work',
  dev: 'code',
  personal: 'mood',
  menu: 'menu',
  close: 'close',
  up: 'arrow_upward',
  arrow: 'arrow_forward',
  external: 'arrow_outward',
  search: 'search',
  copy: 'content_copy',
  download: 'download',
  check: 'check',
  // Tema
  sun: 'light_mode',
  moon: 'dark_mode',
  // Contacto y contenido
  mail: 'mail',
  pdf: 'picture_as_pdf',
  doc: 'description',
  rss: 'rss_feed',
  place: 'location_on',
  calendar: 'calendar_month',
  institution: 'account_balance',
  school: 'school',
  // CV: grupos y logros
  cert: 'workspace_premium',
  shield: 'shield',
  server: 'dns',
  rocket: 'rocket_launch',
  support: 'support_agent',
  voice: 'record_voice_over',
  palette: 'palette',
  refresh: 'autorenew',
  hub: 'hub',
  data: 'database',
  drop: 'water_drop',
  brain: 'psychology',
  stats: 'query_stats',
  forum: 'forum',
  block: 'data_object',
  layout: 'dashboard',
  lang: 'language',
  terminal: 'terminal',
  bolt: 'bolt',
} as const;

export const BRAND_ICONS = {
  github: 'github',
  gitlab: 'gitlab',
  drupal: 'drupal',
  php: 'php',
  python: 'python',
  react: 'react',
  node: 'nodedotjs',
  bootstrap: 'bootstrap',
  cpp: 'cplusplus',
  html: 'html5',
  css: 'css',
  js: 'javascript',
  java: 'openjdk',
  wordpress: 'wordpress',
  ts: 'typescript',
  next: 'nextdotjs',
  astro: 'astro',
  mysql: 'mysql',
  docker: 'docker',
  git: 'git',
  linux: 'linux',
} as const;

export const EXTRA_ICONS = {
  linkedin: 'linkedin',
} as const;

export const CUSTOM_ICONS = {
  packagist: 'packagist',
} as const;

export type IconName =
  | keyof typeof MATERIAL_ICONS
  | keyof typeof BRAND_ICONS
  | keyof typeof EXTRA_ICONS
  | keyof typeof CUSTOM_ICONS;
