// Index de la recherche produits du header, un fichier par langue, chargé
// seulement quand on ouvre la recherche (pas dans chaque page).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../../site.config.mjs';
import { parseEntrySlug, localePrefix, ACTIVE_LOCALES, type Locale } from '../../lib/i18n';

export function getStaticPaths() {
  return ACTIVE_LOCALES.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Locale;
  const lp = localePrefix(lang);
  const all = await getCollection('products');
  const byKey = new Map(all.map((p) => [p.slug, p]));
  const cats = (siteConfig.productCategories || []) as { slug: string; label: string; labels?: Record<string, string> }[];
  const catLabel = (slug: string) => {
    const c = cats.find((x) => x.slug === slug);
    return c ? (lang === 'fr' ? c.label : c.labels?.[lang] ?? c.label) : '';
  };
  const items = all
    .filter((p) => parseEntrySlug(p.slug).lang === 'fr')
    .sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0) || b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((p) => {
      const slug = parseEntrySlug(p.slug).slug;
      const tr = lang === 'fr' ? p : byKey.get(`${lang}/${slug}`) ?? p;
      return {
        n: tr.data.name,
        d: tr.data.shortDescription ?? '',
        c: (p.data.categories ?? []).map(catLabel).filter(Boolean).join(' '),
        u: `${lp}/product/${slug}/`,
        i: p.data.image.replace(/\.webp$/, '-400w.webp'),
      };
    });
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
