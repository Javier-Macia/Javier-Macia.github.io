/* Copia a src/icons/ solo los SVG declarados en src/config/icons.ts.
   Las dependencias (@material-symbols/svg-400, simple-icons) traen miles de
   ficheros y son solo de desarrollo: lo que se versiona es src/icons/.
   Uso: npm run icons
   Related: @src/config/icons.ts, @src/components/Icon.astro */
import { readFile, writeFile, readdir, unlink, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'src/icons');
const SOURCES = {
  material: resolve(root, 'node_modules/@material-symbols/svg-400/outlined'),
  brand: resolve(root, 'node_modules/simple-icons/icons'),
  extra: resolve(root, 'node_modules/bootstrap-icons/icons'),
};

// Lee el registro sin compilar TypeScript: son dos objetos literales planos.
const src = await readFile(resolve(root, 'src/config/icons.ts'), 'utf8');
const parse = (name) => {
  const head = `export const ${name} = {`;
  const from = src.indexOf(head);
  if (from === -1) throw new Error(`No encuentro ${name} en src/config/icons.ts`);
  const body = src.slice(from + head.length, src.indexOf('} as const;', from));
  return Object.fromEntries(
    [...body.matchAll(/^[ 	]*([a-z][a-zA-Z0-9]*)[ 	]*:[ 	]*'([^']+)'/gm)].map((m) => [m[1], m[2]])
  );
};

const wanted = [
  ...Object.entries(parse('MATERIAL_ICONS')).map(([k, v]) => [k, v, 'material']),
  ...Object.entries(parse('BRAND_ICONS')).map(([k, v]) => [k, v, 'brand']),
  ...Object.entries(parse('EXTRA_ICONS')).map(([k, v]) => [k, v, 'extra']),
];

await mkdir(out, { recursive: true });
const missing = [];
const written = new Set();

for (const [alias, file, kind] of wanted) {
  const from = resolve(SOURCES[kind], `${file}.svg`);
  if (!existsSync(from)) { missing.push(`${alias} -> ${kind}/${file}.svg`); continue; }
  // Normaliza: quita width/height fijos y fuerza currentColor. El viewBox se conserva
  // porque Material (0 -960 960 960) y Simple Icons (0 0 24 24) no coinciden.
  const raw = await readFile(from, 'utf8');
  const viewBox = raw.match(/viewBox="([^"]+)"/)?.[1];
  if (!viewBox) { missing.push(`${alias}: sin viewBox`); continue; }
  // Simple Icons mete un <title> con el nombre de la marca. Los iconos son
  // decorativos (aria-hidden) y ese título se cuela en el textContent.
  const inner = raw
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .trim();
  await writeFile(resolve(out, `${alias}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="currentColor">${inner}</svg>\n`);
  written.add(`${alias}.svg`);
}

for (const [alias, file] of Object.entries(parse('CUSTOM_ICONS'))) {
  if (!existsSync(resolve(out, `${file}.svg`))) { missing.push(`${alias} -> custom/${file}.svg`); continue; }
  written.add(`${alias}.svg`);
}

// Borra los que ya no estén en el registro, para que src/icons/ no acumule basura.
for (const f of await readdir(out)) {
  if (f.endsWith('.svg') && !written.has(f)) { await unlink(resolve(out, f)); console.log(`  - ${f} (fuera del registro)`); }
}

console.log(`${written.size} iconos en src/icons/`);
if (missing.length) { console.error('\nNO ENCONTRADOS:\n  ' + missing.join('\n  ')); process.exit(1); }
