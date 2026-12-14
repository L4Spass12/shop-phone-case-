// Flux Google Merchant Center « une coque par modèle », France (voir
// src/lib/google-feed-models.ts). À ajouter dans Merchant Center comme
// SOURCE DE DONNÉES PRINCIPALE supplémentaire (Produits > Sources de
// données > Ajouter > Fichier > URL) :
// https://moroji.com/catalogue-google-modeles.tsv, récupération quotidienne.
// Mêmes prix, livraison et catégorie que catalogue-google.tsv.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';
import { parseEntrySlug } from '../lib/i18n';
import { FEED_MODELS, feedImageUrl, modelItems } from '../lib/google-feed-models';

const SITE = siteConfig.url;
const GOOGLE_CATEGORY = '2353';
const SHIPPING = 'FR:::2.90 EUR';
const t = (v: string) => v.replace(/[\t\r\n]+/g, ' ').trim();
const eur = (n: number) => `${n.toFixed(2)} EUR`;

export const GET: APIRoute = async () => {
  const labels = new Map(
    (siteConfig.productCategories as { slug: string; label: string; theme?: boolean }[])
      .filter((cat) => cat.theme)
      .map((cat) => [cat.slug, cat.label]),
  );
  const products = new Map(
    (await getCollection('products'))
      .filter((p) => parseEntrySlug(p.slug).lang === 'fr')
      .map((p) => [p.slug, p.data]),
  );
  const models = new Map(FEED_MODELS.map((m) => [m.id, m]));

  const head = [
    'id', 'title', 'description', 'link', 'image_link', 'additional_image_link', 'availability', 'price', 'sale_price',
    'brand', 'condition', 'identifier_exists', 'google_product_category', 'product_type',
    'shipping', 'custom_label_0', 'custom_label_1', 'custom_label_2', 'custom_label_3',
  ];

  const rows = (await modelItems()).map((it) => {
    const d = products.get(it.slug)!;
    const m = models.get(it.modelId)!;
    const theme = d.categories.map((s) => labels.get(s)).find(Boolean) ?? 'Coques';
    const promo = d.compareAtPrice && d.compareAtPrice > d.price;
    const relief = d.printModes.includes('relief');
    const title = `${d.name} pour ${m.fullName}, imprimée en France`.slice(0, 150);
    const description = [
      d.shortDescription,
      `Coque transparente moulée pour ${/^[aeiouyh]/i.test(m.fullName) ? `l'${m.fullName}` : `le ${m.fullName}`}.`,
      relief ? 'Impression à plat ou en relief, au choix.' : 'Impression à plat.',
      "Imprimée à l'unité dans notre atelier en France, expédiée sous 48 h.",
    ].join(' ');
    return [
      it.id,
      title,
      description.slice(0, 5000),
      `${SITE}/product/${it.slug}/?modele=${it.modelId}`,
      feedImageUrl(it.id),
      `${SITE}/catalogue/${it.slug}.jpg`,
      'in_stock',
      eur(promo ? d.compareAtPrice! : d.price),
      promo ? eur(d.price) : '',
      siteConfig.name,
      'new',
      'no',
      GOOGLE_CATEGORY,
      `Coques de téléphone > ${m.brand === 'apple' ? 'iPhone' : 'Samsung Galaxy'} > ${m.fullName}`,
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
