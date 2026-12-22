// Flux produits Google Merchant Center (fiches gratuites Google Shopping,
// onglet Shopping, Google Images, et la recherche IA de Google).
// Merchant Center > Produits > Ajouter des produits > Fichier > URL :
// https://moroji.com/catalogue-google.tsv, récupération quotidienne.
//
// Séparé de catalogue-meta.csv : Google exige `identifier_exists` (pas de
// GTIN sur une coque imprimée à la demande) et lit la livraison ligne par
// ligne. Changer le flux Meta en direct risquerait la campagne en cours.
// Mêmes id que le pixel Meta et la vitrine : le slug du produit.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';
import { parseEntrySlug } from '../lib/i18n';

const SITE = siteConfig.url;
// Taxonomie Google 2353 : Electronics > Communications > Telephony >
// Mobile Phone Accessories > Mobile Phone Cases.
const GOOGLE_CATEGORY = '2353';
// Tarif le moins cher pour la France (Lettre suivie), comme dans le
// balisage Product des fiches : Google compare les deux.
const SHIPPING = 'FR:::2.90 EUR';

// TSV : ni tabulation ni retour à la ligne dans une cellule.
const t = (v: string) => v.replace(/[\t\r\n]+/g, ' ').trim();
const eur = (n: number) => `${n.toFixed(2)} EUR`;

export const GET: APIRoute = async () => {
  const shop = siteConfig.shop ?? {};
  const labels = new Map(
    (siteConfig.productCategories as { slug: string; label: string; theme?: boolean }[])
      .filter((cat) => cat.theme)
      .map((cat) => [cat.slug, cat.label]),
  );
  const products = (await getCollection('products'))
    .filter((p) => parseEntrySlug(p.slug).lang === 'fr')
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const head = [
    'id', 'title', 'description', 'link', 'image_link', 'availability', 'price', 'sale_price',
    'brand', 'condition', 'identifier_exists', 'google_product_category', 'product_type',
    'shipping', 'custom_label_0', 'custom_label_1',
  ];

  const rows = products.map((p) => {
    const d = p.data;
    const theme = d.categories.map((s) => labels.get(s)).find(Boolean) ?? 'Coques';
    const promo = d.compareAtPrice && d.compareAtPrice > d.price;
    const relief = d.printModes.includes('relief');
    // Le titre est ce que Google affiche et ce qui matche les recherches :
    // « coque » + marques + « France » couvrent les requêtes les plus tapées.
    const title = `${d.name} pour iPhone, Samsung, Xiaomi, Pixel et Honor, imprimée en France`.slice(0, 150);
    const description = [
      d.shortDescription,
      relief ? 'Impression à plat ou en relief, au choix.' : 'Impression à plat.',
      "Imprimée à l'unité dans notre atelier de Roubaix, expédiée sous 48 h.",
      'Disponible pour iPhone, Samsung Galaxy, Xiaomi, Google Pixel et Honor.',
    ].join(' ');
    return [
      p.slug,
      title,
      description.slice(0, 5000),
      `${SITE}/product/${p.slug}/`,
      `${SITE}/catalogue/${p.slug}.jpg`,
      'in_stock',
      eur(promo ? d.compareAtPrice! : d.price),
      promo ? eur(d.price) : '',
      siteConfig.name,
      'new',
      'no',
      GOOGLE_CATEGORY,
      `Coques de téléphone > ${theme}`,
      SHIPPING,
      theme,
      relief ? 'relief' : 'plat',
    ].map(t).join('\t');
  });

  // La coque personnalisée : le produit que les gens cherchent le plus
  // (« coque personnalisée photo »), absent de la collection products.
  const flat = (shop.customCasePriceCents ?? 2290) / 100;
  rows.push(
    [
      'custom',
      'Coque personnalisée avec photo, prénom ou texte, imprimée en France',
      "Créez votre coque de téléphone personnalisée en ligne : ajoutez vos photos, un prénom ou un texte, avec aperçu en direct. Impression à plat ou en relief dans notre atelier de Roubaix, expédiée sous 48 h. Pour iPhone, Samsung Galaxy, Xiaomi, Google Pixel et Honor. Une idée cadeau unique.",
      `${SITE}/coque-personnalisee/`,
      `${SITE}/images/menu-studio-wide.webp`,
      'in_stock',
      eur(flat),
      '',
      siteConfig.name,
      'new',
      'no',
      GOOGLE_CATEGORY,
      'Coques de téléphone > Coque personnalisée',
      SHIPPING,
      'Personnalisée',
      'plat',
    ].map(t).join('\t'),
  );

  return new Response([head.join('\t'), ...rows].join('\n') + '\n', {
    headers: { 'Content-Type': 'text/tab-separated-values; charset=utf-8' },
  });
};
