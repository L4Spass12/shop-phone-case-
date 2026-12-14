// Flux Google Merchant Center « une coque par modèle », Allemagne (voir
// src/lib/google-feed-models.ts et catalogue-google-modeles.tsv.ts) :
// https://moroji.com/catalogue-google-modeles-de.tsv, pays de vente
// Allemagne, langue allemand. Mêmes prix et livraison que catalogue-google-de.tsv.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';
import { parseEntrySlug } from '../lib/i18n';
import { FEED_MODELS, feedImageUrl, modelItems } from '../lib/google-feed-models';

const SITE = siteConfig.url;
const GOOGLE_CATEGORY = '2353';
const SHIPPING = 'DE:::6.90 EUR';
const t = (v: string) => v.replace(/[\t\r\n]+/g, ' ').trim();
const eur = (n: number) => `${n.toFixed(2)} EUR`;

export const GET: APIRoute = async () => {
  const labels = new Map(
    (siteConfig.productCategories as { slug: string; label: string; labels?: Record<string, string>; theme?: boolean }[])
      .filter((cat) => cat.theme)
      .map((cat) => [cat.slug, cat.labels?.de ?? cat.label]),
  );
  const all = await getCollection('products');
  const products = new Map(
    all.filter((p) => parseEntrySlug(p.slug).lang === 'fr').map((p) => [p.slug, p.data]),
  );
  const german = new Map(
    all.filter((p) => parseEntrySlug(p.slug).lang === 'de').map((p) => [parseEntrySlug(p.slug).slug, p.data]),
  );
  const models = new Map(FEED_MODELS.map((m) => [m.id, m]));

  const head = [
    'id', 'title', 'description', 'link', 'image_link', 'additional_image_link', 'availability', 'price', 'sale_price',
    'brand', 'condition', 'identifier_exists', 'google_product_category', 'product_type',
    'shipping', 'custom_label_0', 'custom_label_1', 'custom_label_2', 'custom_label_3',
  ];

  const rows = (await modelItems()).filter((it) => german.has(it.slug)).map((it) => {
    const d = products.get(it.slug)!;
    const g = german.get(it.slug)!;
    const m = models.get(it.modelId)!;
    const theme = d.categories.map((s) => labels.get(s)).find(Boolean) ?? 'Hüllen';
    const promo = d.compareAtPrice && d.compareAtPrice > d.price;
    const relief = d.printModes.includes('relief');
    const title = `${g.name} für ${m.fullName}, in Frankreich bedruckt`.slice(0, 150);
    const description = [
      g.shortDescription,
      `Transparente Hülle, passgenau für das ${m.fullName}.`,
      relief ? 'Flacher oder erhabener Druck, nach Wahl.' : 'Flacher Druck.',
      'Einzeln in unserem Atelier in Frankreich bedruckt, Versand innerhalb von 48 Stunden.',
    ].join(' ');
    return [
      it.id,
      title,
      description.slice(0, 5000),
      `${SITE}/de/product/${it.slug}/?modele=${it.modelId}`,
      feedImageUrl(it.id),
      `${SITE}/catalogue/${it.slug}.jpg`,
      'in_stock',
      eur(promo ? d.compareAtPrice! : d.price),
      promo ? eur(d.price) : '',
      siteConfig.name,
      'new',
      'no',
      GOOGLE_CATEGORY,
      `Handyhüllen > ${m.brand === 'apple' ? 'iPhone' : 'Samsung Galaxy'} > ${m.fullName}`,
      SHIPPING,
      theme,
      relief ? 'relief' : 'plat',
      m.id,
      'par-modele',
    ].map(t).join('\t');
  });

  return new Response([head.join('\t'), ...rows].join('\n') + '\n', {
    headers: { 'Content-Type': 'text/tab-separated-values; charset=utf-8' },
  });
};
