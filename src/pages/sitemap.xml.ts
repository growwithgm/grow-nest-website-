import type { APIRoute } from 'astro';
import { BASE, PATHS, GUIDES, services, pages, home, type Lang } from '../lib/site';
import { guides } from '../lib/guides';

// lastmod comes from the "updated" date of each page, so it only moves when the text does.
const esc = (s: string) => s.replace(/&/g, '&amp;');
const iso = (d: Date) => d.toISOString().slice(0, 10);

export const GET: APIRoute = async () => {
  const rows: string[] = [];
  const row = (loc: string, mod: string, alt?: Record<Lang, string> | null) => {
    const links = alt ? ([['es-ES', alt.es], ['en', alt.en], ['x-default', alt.es]].map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${BASE}${esc(h)}"/>`).join('')) : '';
    rows.push(`  <url><loc>${BASE}${esc(loc)}</loc><lastmod>${mod}</lastmod>${links}</url>`);
  };
  for (const [key, p] of Object.entries(PATHS)) {
    if (key === 'privacy') continue; // noindex
    const src = (key === 'home' ? home : (services as any)[key] ?? (pages as any)[key]) as Record<Lang, { updated: string }>;
    for (const lang of ['es', 'en'] as const) row(p[lang], src[lang].updated, p);
  }
  const all = { es: await guides('es'), en: await guides('en') };
  for (const lang of ['es', 'en'] as const) {
    if (!all[lang].length) continue;
    const other = lang === 'es' ? 'en' : 'es';
    const mod = (g: any) => iso(g.data.updated ?? g.data.date);
    row(GUIDES[lang], all[lang].map(mod).sort().at(-1)!, all[other].length ? GUIDES : null);
    for (const g of all[lang]) {
      const twin = all[other].find((t) => t.id === g.data.translation);
      const me = `${GUIDES[lang]}${g.id}/`;
      row(me, mod(g), twin ? ({ [lang]: me, [other]: `${GUIDES[other]}${twin.id}/` } as Record<Lang, string>) : null);
    }
  }
  row('/weftora/', '2026-12-23');
  row('/weftora/support/', '2026-12-23');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
