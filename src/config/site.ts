/*  Identidad del sitio.
 *  Recupera lo que vivía en _config.yml de Jekyll y en el JSON-LD que estaba
 *  escrito a mano en _layouts/default.html.
 */

export const SITE = {
  url: 'https://javierms.dev',
  title: 'Javier Maciá Sempere',
  description:
    'Portfolio personal de Javier Maciá Sempere, ingeniero informático y ' +
    'desarrollador Full Stack. Especializado en Drupal, PHP, JavaScript, ' +
    'Next.js y TypeScript.',
  lang: 'es',
  ogLocale: 'es_ES',
  defaultImage: '/assets/img/jms.jpg',
} as const;

export const PERSON = {
  name: 'Javier Maciá Sempere',
  alternateName: 'Javier MS',
  url: 'https://javierms.dev/',
  image: '/assets/img/jms.jpg',
  email: 'javierms.dev@gmail.com',
  jobTitle: 'Desarrollador Full Stack',
  description:
    'Ingeniero informático y desarrollador Full Stack especializado en ' +
    'Drupal, PHP y JavaScript.',
  twitter: 'javierms_dev',
  alumniOf: 'Universidad Miguel Hernández de Elche',
  sameAs: [
    'https://www.linkedin.com/in/javiermaciasempere/',
    'https://github.com/Javier-Macia',
    'https://gitlab.com/Javier-Macia',
  ],
  knowsAbout: [
    'Drupal',
    'PHP',
    'JavaScript',
    'Next.js',
    'TypeScript',
    'Full Stack Development',
  ],
} as const;

/** Feeds RSS declarados en los layouts con <link rel="alternate">. */
export const FEEDS = [
  { title: 'Javier Maciá · Dev', href: '/dev/rss.xml' },
  { title: 'Javier Maciá · Personal', href: '/blog/rss.xml' },
] as const;
