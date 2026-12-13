/* Verified CV skills graph (symmetric bidirectional edges) and real-world ecosystem lenses.
   Related: @src/lib/stack-constellation.ts @src/components/home/StackList.astro */

export interface TechInfo {
  role: string;
  cv: string;
}

export interface EcosystemLens {
  id: string;
  label: string;
  hub: string;
  summary: string;
  nodes: string[];
}

export const ECOSYSTEMS: EcosystemLens[] = [
  {
    id: 'drupal',
    label: 'Drupal & Enterprise',
    hub: 'Drupal',
    summary: 'The Blue DropSense, Packagist y PCUMH: intranets, portales, módulos y APIs REST en producción.',
    nodes: ['Drupal', 'PHP', 'MySQL', 'Docker · DDEV', 'Linux', 'Git', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'ia',
    label: 'IA & FocusAI',
    hub: 'Claude & IA',
    summary: 'TFG galardonado FocusAI, Saturdays.AI y Claude Academy: visión en tiempo real y flujos agénticos.',
    nodes: ['Claude & IA', 'Python', 'TypeScript', 'React', 'Next.js', 'Node.js', 'MySQL', 'Drupal'],
  },
  {
    id: 'web',
    label: 'Web & Open Source',
    hub: 'TypeScript',
    summary: 'GIOS, esta web y 3 paquetes OSS: sitios ultrarrápidos, CMS a medida, UX accesible y SEO.',
    nodes: ['TypeScript', 'Astro', 'JavaScript', 'React', 'Next.js', 'WordPress', 'PHP', 'HTML', 'CSS', 'Git'],
  },
  {
    id: 'sistemas',
    label: 'Sistemas & FTTH',
    hub: 'Linux',
    summary: 'Aire Networks, Cisco y UMH: servidores Linux, routers/ONTs, VLANs, ciberseguridad y C/C++.',
    nodes: ['Linux', 'Redes & FTTH', 'Docker · DDEV', 'C / C++', 'Java', 'Python', 'Git'],
  },
];

export const TECH_INFO: Record<string, TechInfo> = {
  Drupal: { role: 'CMS & Arquitectura Backend (7–11)', cv: 'DropSense · 3 módulos Packagist · Experto Forcontu · PCUMH' },
  PHP: { role: 'Módulos a medida, POO & APIs REST', cv: 'DropSense · GIOS · Packagist (PHP 8.3)' },
  WordPress: { role: 'Desarrollo de temas y plugins a medida', cv: 'GIOS Brand Distribution (responsable técnico)' },
  MySQL: { role: 'Modelado relacional y consultas SQL', cv: 'DropSense · GIOS · Grado UMH' },
  Python: { role: 'IA aplicada, Deep Learning y scripting', cv: 'FocusAI (TFG premiado) · Saturdays.AI' },
  'Node.js': { role: 'Runtime JS, tooling y servicios web', cv: 'Ecosistema Astro/Next.js · CV Frameworks' },
  Java: { role: 'Programación orientada a objetos', cv: 'Ingeniería Informática UMH' },
  'C / C++': { role: 'Sistemas operativos y computación paralela', cv: 'Proyectos UMH · Concurrencia y bajo nivel' },
  TypeScript: { role: 'Tipado estático, arquitectura UI y física', cv: 'Esta web · Aplicaciones React y Next.js' },
  JavaScript: { role: 'DOM, Web APIs e interfaces dinámicas', cv: 'DropSense · Subadmin Toolbar · GIOS' },
  React: { role: 'Componentes e interfaces interactivas', cv: 'Aplicaciones web · CV Frameworks' },
  'Next.js': { role: 'Aplicaciones web full-stack', cv: 'Proyectos React con SSR y APIs' },
  Astro: { role: 'Arquitectura estática de cero JS innecesario', cv: 'Portafolio, blog técnico y blog personal' },
  HTML: { role: 'Semántica accesible y estructura SEO', cv: 'DropSense · GIOS · PCUMH' },
  CSS: { role: 'Diseño mobile-first, tokens y micro-interacción', cv: 'DropSense · GIOS · Subadmin Toolbar' },
  'Claude & IA': { role: 'Agentes, automatización y modelos de IA', cv: '3 insignias Claude Academy · FocusAI · Saturdays.AI' },
  'Docker · DDEV': { role: 'Entornos reproducibles y contenedores', cv: 'The Blue DropSense · Flujo Drupal local/CI' },
  Linux: { role: 'Administración de servidores y despliegue', cv: 'Servidores en DropSense · Sistemas UMH' },
  Git: { role: 'Control de versiones, ramas y paquetes OSS', cv: 'DropSense · GitHub/GitLab · Packagist' },
  'Redes & FTTH': { role: 'Routers, ONTs, VLANs, IP y ciberseguridad', cv: 'Aire Networks · 2 insignias Cisco Academy' },
};

const EDGES: [string, string][] = [
  ['Drupal', 'PHP'], ['Drupal', 'MySQL'], ['Drupal', 'Docker · DDEV'], ['Drupal', 'Linux'],
  ['Drupal', 'JavaScript'], ['Drupal', 'HTML'], ['Drupal', 'CSS'], ['Drupal', 'Git'], ['Drupal', 'Claude & IA'],
  ['PHP', 'WordPress'], ['PHP', 'MySQL'], ['PHP', 'Docker · DDEV'], ['PHP', 'Linux'], ['PHP', 'HTML'], ['PHP', 'Git'],
  ['WordPress', 'MySQL'], ['WordPress', 'JavaScript'], ['WordPress', 'HTML'], ['WordPress', 'CSS'],
  ['MySQL', 'Python'], ['MySQL', 'Node.js'], ['MySQL', 'Java'],
  ['Python', 'Claude & IA'], ['Python', 'Linux'], ['Python', 'Docker · DDEV'], ['Python', 'Git'],
  ['Node.js', 'TypeScript'], ['Node.js', 'JavaScript'], ['Node.js', 'Next.js'], ['Node.js', 'Astro'], ['Node.js', 'Docker · DDEV'],
  ['Java', 'C / C++'], ['Java', 'Git'],
  ['C / C++', 'Linux'], ['C / C++', 'Git'],
  ['TypeScript', 'JavaScript'], ['TypeScript', 'React'], ['TypeScript', 'Next.js'], ['TypeScript', 'Astro'], ['TypeScript', 'Claude & IA'], ['TypeScript', 'Git'],
  ['JavaScript', 'React'], ['JavaScript', 'Astro'], ['JavaScript', 'HTML'], ['JavaScript', 'CSS'],
  ['React', 'Next.js'], ['React', 'HTML'], ['React', 'CSS'],
  ['Astro', 'HTML'], ['Astro', 'CSS'], ['Astro', 'Git'],
  ['HTML', 'CSS'],
  ['Claude & IA', 'Git'], ['Claude & IA', 'Docker · DDEV'],
  ['Docker · DDEV', 'Linux'], ['Docker · DDEV', 'Git'], ['Docker · DDEV', 'Redes & FTTH'],
  ['Linux', 'Git'], ['Linux', 'Redes & FTTH'],
];

const ADJ = new Map<string, Set<string>>();
for (const [a, b] of EDGES) {
  if (!ADJ.has(a)) ADJ.set(a, new Set());
  if (!ADJ.has(b)) ADJ.set(b, new Set());
  ADJ.get(a)!.add(b);
  ADJ.get(b)!.add(a);
}

export function getTechLinks(name: string): string[] {
  return Array.from(ADJ.get(name) ?? []);
}
