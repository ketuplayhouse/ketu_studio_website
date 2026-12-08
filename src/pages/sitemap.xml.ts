import type { APIRoute } from 'astro';
import { langs, localePath } from '../lib/i18n';

/** Pages that exist in both languages. Update lastmod when a page changes. */
const pages = [
  { path: '/', lastmod: '2026-12-05' },
  { path: '/about.html', lastmod: '2026-12-05' },
  { path: '/privacy-policy.html', lastmod: '2026-12-05' },
  { path: '/terms-of-service.html', lastmod: '2026-12-05' },
  { path: '/discord-privacy.html', lastmod: '2026-12-08' },
];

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
