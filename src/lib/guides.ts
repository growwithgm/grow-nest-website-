import { getCollection } from 'astro:content';
import type { Lang } from './site';

/** Published guides of one language, newest first. */
export async function guides(lang: Lang) {
  const all = await getCollection(lang === 'es' ? 'guias' : 'guides', ({ data }) => !data.draft);
  return all.sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
}
/** Wide tables scroll inside their own box and can be reached with the keyboard. */
export const wrapTables = (html: string, label: string) => {
  let n = 0;
  return html.replace(/<table>/g, () => `<div class="tw" tabindex="0" role="region" aria-label="${label} ${++n}"><table>`).replace(/<\/table>/g, '</table></div>');
};
