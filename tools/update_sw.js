/** Erneuert die Dateiliste in sw.js: node tools/update_sw.js */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SW = join(ROOT, 'sw.js');
const BLOCK = /const FILES = \[\n[\s\S]*?\n\];/;

/** Alles, was die App zum Starten braucht. */
export function appFiles() {
  const out = ['./', 'manifest.webmanifest'];
  for (const dir of ['assets', 'css', 'data', 'js']) {
    for (const f of readdirSync(join(ROOT, dir), { recursive: true })) {
      const path = `${dir}/${f.replaceAll('\\', '/')}`;
      if (/\.(js|css|svg|png|woff2)$/.test(path)) out.push(path);
    }
  }
  return out.sort();
}

export const render = (src) => src.replace(BLOCK, () => `const FILES = [\n${appFiles().map((f) => `  '${f}',`).join('\n')}\n];`);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(SW, render(readFileSync(SW, 'utf8')));
  console.log(`${appFiles().length} Dateien in sw.js eingetragen.`);
}
