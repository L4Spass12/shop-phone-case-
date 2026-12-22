// Flux Google Merchant Center pour l'ALLEMAGNE (langue de, pays DE).
// Merchant Center > Sources de données > Ajouter > Fichier > URL :
// https://moroji.com/catalogue-google-de.tsv, langue « allemand », pays
// « Allemagne ». Le flux français (catalogue-google.tsv) couvre FR/BE/LU.
//
// Textes : la traduction allemande de chaque fiche (src/content/products/de).
// Prix, images, rendus et catégories : la fiche française, comme sur le site.
// Mêmes id que le flux français : Google les distingue par langue et pays.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';
import { parseEntrySlug } from '../lib/i18n';

const SITE = siteConfig.url;
const GOOGLE_CATEGORY = '2353';
// Mondial Relay vers l'Allemagne (page Livraisons et retours) : 6,90 €.
const SHIPPING = 'DE:::6.90 EUR';

const t = (v: string) => v.replace(/[\t\r\n]+/g, ' ').trim();
const eur = (n: number) => `${n.toFixed(2)} EUR`;

type Cat = { slug: string; label: string; labels?: Record<string, string>; theme?: boolean };

export const GET: APIRoute = async () => {
  const shop = siteConfig.shop ?? {};
  const themes = new Map(
    (siteConfig.productCategories as Cat[])
      .filter((c) => c.theme)
      .map((c) => [c.slug, c.labels?.de ?? c.label]),
  );
  const all = await getCollection('products');
  const fr = new Map(
    all.filter((p) => parseEntrySlug(p.slug).lang === 'fr').map((p) => [parseEntrySlug(p.slug).slug, p]),
  );
  const de = all
    .filter((p) => parseEntrySlug(p.slug).lang === 'de')
    .map((p) => ({ slug: parseEntrySlug(p.slug).slug, de: p.data, fr: fr.get(parseEntrySlug(p.slug).slug)?.data }))
    .filter((p): p is typeof p & { fr: NonNullable<typeof p.fr> } => Boolean(p.fr))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const head = [
    'id', 'title', 'description', 'link', 'image_link', 'availability', 'price', 'sale_price',
    'brand', 'condition', 'identifier_exists', 'google_product_category', 'product_type',
    'shipping', 'custom_label_0', 'custom_label_1',
  ];

  const rows = de.map(({ slug, de: d, fr: f }) => {
    const theme = f.categories.map((s) => themes.get(s)).find(Boolean) ?? 'Hüllen';
    const promo = f.compareAtPrice && f.compareAtPrice > f.price;
    const relief = f.printModes.includes('relief');
    const title = `${d.name} für iPhone, Samsung, Xiaomi, Pixel und Honor, in Frankreich bedruckt`.slice(0, 150);
    const description = [
      d.shortDescription,
      relief ? 'Flacher oder erhabener Druck, nach Wahl.' : 'Flacher Druck.',
      'Einzeln in unserem Atelier in Frankreich bedruckt, Versand innerhalb von 48 Stunden.',
      'Erhältlich für iPhone, Samsung Galaxy, Xiaomi, Google Pixel und Honor.',
    ].join(' ');
    return [
      slug,
      title,
      description.slice(0, 5000),
      `${SITE}/de/product/${slug}/`,
      `${SITE}/catalogue/${slug}.jpg`,
      'in_stock',
      eur(promo ? f.compareAtPrice! : f.price),
      promo ? eur(f.price) : '',
      siteConfig.name,
      'new',
      'no',
      GOOGLE_CATEGORY,
      `Handyhüllen > ${theme}`,
      SHIPPING,
      theme,
      relief ? 'relief' : 'plat',
    ].map(t).join('\t');
  });

  const flat = (shop.customCasePriceCents ?? 2290) / 100;
  rows.push(
    [
      'custom',
      'Personalisierte Handyhülle mit Foto, Name oder Text, in Frankreich bedruckt',
      'Gestalte deine personalisierte Handyhülle online: Füge deine Fotos, einen Namen oder einen Text hinzu, mit Live-Vorschau. Flacher oder erhabener Druck in unserem Atelier in Frankreich, Versand innerhalb von 48 Stunden. Für iPhone, Samsung Galaxy, Xiaomi, Google Pixel und Honor. Eine einzigartige Geschenkidee.',
      `${SITE}/de/coque-personnalisee/`,
      `${SITE}/images/menu-studio-wide.webp`,
      'in_stock',
      eur(flat),
      '',
      siteConfig.name,
      'new',
      'no',
      GOOGLE_CATEGORY,
      'Handyhüllen > Personalisierte Hülle',
      SHIPPING,
      'Personalisiert',
      'plat',
    ].map(t).join('\t'),
  );

  return new Response([head.join('\t'), ...rows].join('\n') + '\n', {
    headers: { 'Content-Type': 'text/tab-separated-values; charset=utf-8' },
  });
};
