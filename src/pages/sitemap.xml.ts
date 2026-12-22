import { execFileSync } from 'node:child_process';
import type { APIRoute } from 'astro';
import { langs, localePath } from '../lib/i18n';

/** Date of the last commit that touched the content of a page. */
function lastChange(files: string[]): string {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim();
    if (date) return date;
  } catch { /* built outside git */ }
  return new Date().toISOString().slice(0, 10);
}

/** Pages that exist in both languages, with the files that hold their content. */
const pages = [
  { path: '/', files: ['src/components/Home.astro', 'src/components/Stage.astro', 'src/lib/games.ts', 'src/lib/news.ts', 'src/lib/i18n.ts'] },
  { path: '/about.html', files: ['src/components/About.astro', 'src/lib/games.ts', 'src/lib/i18n.ts'] },
  { path: '/privacy-policy.html', files: ['src/content/legal/privacy.es.html', 'src/content/legal/privacy.en.html'] },
  { path: '/terms-of-service.html', files: ['src/content/legal/terms.es.html', 'src/content/legal/terms.en.html'] },
  { path: '/discord-privacy.html', files: ['src/content/legal/discord.es.html', 'src/content/legal/discord.en.html'] },
].map(({ path, files }) => ({ path, lastmod: lastChange(files) }));

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const urls = pages.flatMap(({ path, lastmod }) => langs.map((lang) => {
    const alts = langs
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(l, path))}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(localePath('es', path))}"/>`)
      .join('\n');
    return `  <url>\n    <loc>${abs(localePath(lang, path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alts}\n  </url>`;
  }));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
