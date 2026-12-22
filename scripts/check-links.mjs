// Fails the build if a page in dist/ points to a file or section that does not exist.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replaceAll('\\', '/'));
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(dist, p), 'utf8')]));
const broken = [];

for (const [page, body] of Object.entries(html)) {
  for (const [, raw] of body.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|data:|\/\/)/.test(raw)) continue;
    const [path, hash] = raw.split('#');
    let target = path === '' ? page : path.replace(/^\//, '');
    if (target === '' || target.endsWith('/')) target += 'index.html';
    const file = join(dist, target);
    if (!existsSync(file) || !statSync(file).isFile()) broken.push(`${page}: ${raw}`);
    else if (hash && html[target] && !html[target].includes(`id="${hash}"`)) broken.push(`${page}: ${raw} (no such section)`);
  }
}

if (broken.length) {
  console.error(`Broken internal links:\n${broken.join('\n')}`);
  process.exit(1);
}
console.log(`Internal links checked in ${pages.length} pages.`);
