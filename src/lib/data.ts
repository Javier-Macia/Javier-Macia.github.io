import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

/** Carga un .yaml de src/data/ en tiempo de build. */
export function loadData<T = unknown>(relPath: string): T {
  const file = path.join(process.cwd(), 'src', 'data', relPath);
  return YAML.parse(fs.readFileSync(file, 'utf-8')) as T;
}
