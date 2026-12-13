// /llms.txt : présentation de la boutique pour les assistants IA (ChatGPT,
// Perplexity, Claude, Gemini…), au format proposé sur llmstxt.org.
// Régénéré à chaque build depuis le catalogue et site.config.mjs : prix,
// nombre de coques, catégories et modèles restent toujours à jour.
// Aucune promotion datée ici : un assistant la répéterait après la fin.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';
import { parseEntrySlug } from '../lib/i18n';

const SITE = siteConfig.url;
const eur = (cents: number) => (cents / 100).toFixed(2).replace('.', ',') + ' €';

type Brand = { id: string; label: string; models: (string | { label: string })[] };
type Category = { slug: string; label: string; theme?: boolean };

export const GET: APIRoute = async () => {
  const shop = siteConfig.shop ?? {};
  const flat = shop.customCasePriceCents ?? 2290;
  const relief = shop.customCaseReliefPriceCents ?? 2790;

  const products = (await getCollection('products')).filter((p) => parseEntrySlug(p.slug).lang === 'fr');
  // Articles du blog (FR), du plus récent au plus ancien.
  const posts = (await getCollection('blog'))
    .filter((p) => parseEntrySlug(p.slug).lang === 'fr')
    .sort((x, y) => y.data.pubDate.valueOf() - x.data.pubDate.valueOf());
  const brands = siteConfig.phoneModels.brands as Brand[];
  const categories = siteConfig.productCategories as Category[];
  const modelCount = brands.reduce((n, b) => n + b.models.length, 0);
  // Modèles « sur commande » : même coque, expédiée avec quelques jours de plus.
  const od = (siteConfig.phoneModels.onDemand ?? { brands: [] }) as { delayDays?: number; brands: Brand[] };
  const odCount = od.brands.reduce((n, b) => n + b.models.length, 0);
  const odLabels = od.brands.map((b) => b.label);
  const label = (m: string | { label: string }) => (typeof m === 'string' ? m : m.label);

  const line = (title: string, path: string, note?: string) =>
    `- [${title}](${SITE}${path})${note ? ': ' + note : ''}`;

  const txt = `# Moroji

> Moroji est une boutique française de coques de téléphone imprimées à l'unité dans son atelier de Roubaix (Nord, France). Chaque coque est imprimée à la commande, soit à plat, soit en relief (l'encre déposée en plusieurs couches se sent sous le doigt). On peut choisir un des ${products.length} motifs exclusifs du catalogue ou créer sa propre coque personnalisée avec ses photos, un prénom ou un texte.

## L'essentiel

- Coque personnalisée (vos photos, prénom, texte) : ${eur(flat)} à plat, ${eur(relief)} en relief.
- Coques du catalogue : à partir de ${eur(flat)}, option relief disponible sur la plupart des motifs.
- Compatibilité : ${modelCount} modèles en stock (${brands.map((b) => b.label).join(', ')}), plus ${odCount} modèles sur commande (${odLabels.join(', ')}), expédiés ${od.delayDays ?? 2} jours plus tard. Liste complète plus bas.
- Fabrication : imprimée en France, à l'unité, dans notre atelier de Roubaix. Coques transparentes ou à fond coloré.
- Expédition sous 24 à 48 h ouvrées. France : Lettre suivie La Poste 2,90 € (environ 3 jours ouvrés), point relais Mondial Relay 3,90 € (4 à 7 jours ouvrés). Livraison aussi en Belgique, Luxembourg, Pays-Bas, Allemagne, Espagne, Portugal et Italie.
- Paiement sécurisé (Stripe) par carte bancaire, PayPal, Apple Pay ou Google Pay.
- Droit de rétractation de 14 jours après réception (hors coques personnalisées, fabriquées sur mesure).
- Idée cadeau : Noël, Saint-Valentin, anniversaire, fête des mères et des pères. Une coque avec la photo d'un animal, d'un couple ou d'un enfant est un cadeau personnel à petit prix.
- Contact : ${siteConfig.shop?.contactEmail ?? 'contact@moroji.com'}

## Créer sa coque

${line('Coque personnalisée', '/coque-personnalisee/', 'studio en ligne, ajoutez vos photos et textes, aperçu en direct')}
${line('Coque japonaise', '/coque-japonaise/', 'sakura, carpes koï, grues, vagues et estampes, à plat ou en relief')}
${line('Carte cadeau', '/carte-cadeau/', `une coque en relief au choix et la livraison, ${((siteConfig.shop?.giftCardPriceCents ?? 2990) / 100).toFixed(2).replace('.', ',')} €, reçue par e-mail (code, PDF à imprimer), valable 1 an`)}
${line('Coque en relief', '/coque-en-relief/', 'impression en plusieurs couches : le motif ressort et se sent sous les doigts, tous les motifs et le studio')}
${line('Coque photo de chat', '/coque-photo-chat/', 'la photo de votre chat sur une coque')}
${line('Coque photo de chien', '/coque-photo-chien/', 'la photo de votre chien sur une coque')}
${line('Coque foot personnalisée', '/coque-foot-personnalisee/', 'maillot, numéro et nom')}
${line('Coque couple', '/coque-couple/', 'photos à deux, prénoms, date de rencontre, coques assorties (livraison offerte dès 2 coques)')}
${line('Coque prénom', '/coque-prenom/', 'prénom, initiales ou monogramme, 14 polices')}
${line('Coque Polaroid', '/coque-polaroid/', 'vos photos dans des cadres façon Polaroid, de 1 à 17 photos')}
${line('Coque pêle-mêle', '/coque-pele-mele/', 'collage de plusieurs photos sur une coque, même prix quel que soit le nombre de photos')}
${line('Coque Saint-Valentin', '/coque-saint-valentin/', 'cadeau du 14 février avec vos photos, prénoms ou une date')}
${line('Coque fête des mères', '/coque-fete-des-meres/', 'photos des enfants, prénoms ou motifs fleuris, fête des mères le 30 mai 2027')}
${line('Coque meilleure amie', '/coque-meilleure-amie/', 'cadeau d\'anniversaire avec vos photos à deux, coques assorties (livraison offerte dès 2 coques)')}
${line('Coque cadeau de Noël', '/coque-cadeau-noel/')}

## Catalogue

${line('Toutes les coques', '/boutique/')}
${categories.map((c) => line(c.theme ? `Coques ${c.label.toLowerCase()}` : c.label, `/product-category/${c.slug}/`)).join('\n')}

## Coques par modèle de téléphone

${brands
  .map((b) => `- ${b.label} : ${b.models.map(label).join(', ')}`)
  .join('\n')}

Sur commande (+${od.delayDays ?? 2} jours) :
${od.brands
  .map((b) => `- ${b.label} : ${b.models.map(label).join(', ')}`)
  .join('\n')}

Pages dédiées aux modèles les plus demandés : ${SITE}/coques/iphone-17/, ${SITE}/coques/iphone-16/, ${SITE}/coques/galaxy-s25/ (même schéma pour les autres).

${posts.length ? `## Guides et conseils (blog)

${posts.map((p) => line(p.data.title, `/${parseEntrySlug(p.slug).slug}/`, p.data.description)).join('\n')}

` : ''}## Informations pratiques

${line('Avis clients', '/avis/')}
${line('Livraisons et retours', '/livraisons-et-retours/')}
${line('À propos de Moroji', '/a-propos/')}
${line('Contact', '/contact/')}
${line('Conditions générales de vente', '/conditions-generales-de-vente-cgv/')}

## Autres langues

- English: ${SITE}/en/ (custom case: ${SITE}/en/coque-personnalisee/)
- Deutsch: ${SITE}/de/ (personalisierte Hülle: ${SITE}/de/coque-personnalisee/)
`;

  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
