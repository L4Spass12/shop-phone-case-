// Manifeste des configurations ACHETABLES de la boutique. Il sert à deux
// choses, et la seconde est la plus importante :
//
//  1. le menu déroulant de l'écran « Fournisseur » du back-office (au lieu de
//     faire saisir une clé à la main, que l'opérateur ne peut pas deviner
//     puisque c'est la vitrine qui la fabrique) ;
//  2. le PRIX FAISANT FOI. Le panier envoie un prix au serveur de paiement,
//     mais un prix venu du navigateur se modifie dans les outils de
//     développement : sans référence côté serveur, on pouvait payer une coque
//     un centime. Le serveur relit donc le prix ICI avant d'encaisser.
//
// Corollaire du point 2 : un article absent de ce manifeste devient
// INACHETABLE. Tout ce que la boutique vend doit y figurer, produits de test
// internes compris — d'où leur présence, signalée par un libellé préfixé
// plutôt qu'exclue.
//
// Pourquoi un manifeste et pas un scraping du HTML : les clés de variante sont
// écrites par le JS au clic (le sélecteur réécrit data-item-id), donc une lecture
// du HTML ne verrait que la première. Ici les données viennent des collections
// de contenu — la vitrine DÉCLARE ce qu'elle vend, on ne le devine pas.
//
// La clé doit rester identique à celle envoyée au panier :
//   · produit sans variantes  → <slug>
//   · produit avec variantes  → <slug>-v<id de variation>
// Le modèle de téléphone n'est PAS énuméré : la résolution côté Seamless essaie
// « <clé>::<modèle> » puis « <clé> » seule, donc une entrée par variante suffit
// tant que le SKU fournisseur ne dépend pas du modèle. Les énumérer produirait
// des centaines de lignes (2 coloris × 65 modèles) pour aucun gain.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';

type Item = { key: string; label: string; price: number; image: string | null };
const withSlug = (slug: string, list: Item[]) => list.map((it) => ({ ...it, slug }));

export const GET: APIRoute = async () => {
  const products = await getCollection('products');

  // Rendus d'impression proposés, lus sur la fiche FRANÇAISE (référence) :
  // une traduction n'en déclare pas. Une fiche « relief uniquement » ne doit
  // pas exposer sa clé à plat, sinon le plat resterait achetable.
  const frBySlug = new Map(products.map((p) => [p.slug, p]));
  const modesOf = (slug: string) => {
    const fr = frBySlug.get(slug.replace(/^(en|de)\//, '')) ?? frBySlug.get(slug);
    return fr?.data.printModes ?? ['flat', 'relief'];
  };
  const flatImageOf = (slug: string) =>
    (frBySlug.get(slug.replace(/^(en|de)\//, '')) ?? frBySlug.get(slug))?.data.flatImage;

  // TOUTES les langues sont énumérées. La clé d'une traduction n'est pas celle
  // du français : une fiche anglaise envoie « en/mon-produit », puisqu'elle
  // pose data-item-id={sku ?? product.slug} et que le slug d'une entrée
  // traduite porte son préfixe de langue. Les filtrer rendait donc tout achat
  // en anglais ou en allemand impossible, le serveur refusant une clé absente
  // d'ici. Les prix, eux, sont identiques d'une langue à l'autre.
  const catalogue = products
    .flatMap((p) => withSlug(p.slug, (() => {
      const { name, image, variations, attributes } = p.data;
      // Les produits de test restent achetables (cf. en-tête) mais se
      // reconnaissent au premier coup d'œil dans le menu du back-office.
      const prefix = p.slug.startsWith('produit-test-') ? '[test] ' : '';
      // En centimes, comme le panier et Stripe. Les prix du contenu sont en
      // euros : une conversion unique ici évite les écarts d'arrondi.
      const cents = (v: number) => Math.round(v * 100);

      if (!variations?.length) {
        return [{ key: p.slug, label: prefix + name, price: cents(p.data.price), image: image ?? null }];
      }

      // Libellé lisible de la variation : « Noir », « Noir / XL »… reconstruit
      // depuis les attributs, comme le fait la fiche produit.
      const labelFor = (v: (typeof variations)[number]) => {
        const parts = Object.entries(v.attributes ?? {}).map(([attrName, slug]) => {
          const attr = attributes?.find((a) => a.name === attrName);
          return attr?.values.find((val) => val.slug === slug)?.label ?? slug;
        });
        return parts.length ? `${name} - ${parts.join(' / ')}` : name;
      };

      return [
        // Rendu du serveur, avant que le sélecteur de variantes ne démarre :
        // le bouton porte encore la clé du PRODUIT et son prix de base. Un
        // visiteur rapide peut donc envoyer cette clé-là, qu'aucune variante
        // ne produit. Sans elle, il verrait « Article indisponible ».
        { key: p.slug, label: prefix + name, price: cents(p.data.price), image: image ?? null },
        ...variations.map((v) => ({
          key: `${p.slug}-v${v.id}`,
          label: prefix + labelFor(v),
          price: cents(v.price),
          image: v.image ?? image ?? null,
        })),
      ];
    })()));

  // RELIEF : chaque article du catalogue existe en deux rendus, et le rendu
  // décide du prix. Deux clés distinctes plutôt qu'un supplément déclaré côté
  // client, pour la même raison que dans le studio : c'est la clé qui porte le
  // prix faisant foi, donc un panier réécrit en « relief » au tarif du plat ne
  // peut pas passer. La fiche produit fabrique la même clé (cf.
  // PrintModeSelector.astro : clé de base suffixée « -relief »).
  // Seuls les rendus proposés par la fiche (printModes) ont leur clé, et
  // chaque clé porte la photo de SON rendu quand la fiche en a une à plat.
  const reliefSurcharge = siteConfig.shop?.catalogueReliefSurchargeCents ?? 0;
  const items: Array<{ key: string; label: string; price: number; image: string | null }> = [];
  for (const { slug, ...it } of catalogue) {
    const modes = modesOf(slug);
    if (modes.includes('flat')) items.push({ ...it, image: flatImageOf(slug) ?? it.image });
    if (modes.includes('relief')) {
      items.push({
        ...it,
        key: `${it.key}-relief`,
        label: `${it.label} · en relief`,
        price: it.price + reliefSurcharge,
      });
    }
  }

  // La coque personnalisée n'est pas un produit du catalogue : elle est
  // fabriquée au clic dans le studio. Sans cette entrée, le serveur la
  // refuserait. La clé « custom » est celle que le studio place devant le
  // design (custom::<design_id>), et que le serveur retrouve en coupant au « :: ».
  if (siteConfig.shop?.customCasePriceCents) {
    items.push({
      key: 'custom',
      label: 'Coque personnalisée - à plat',
      price: siteConfig.shop.customCasePriceCents,
      image: null,
    });
  }
  // Deux clés distinctes plutôt qu'un supplément déclaré côté client : c'est
  // la clé qui porte le prix faisant foi. Avec une seule entrée, un panier
  // réécrit en « relief » à 29,90 passerait sans obstacle.
  // Carte cadeau : la ligne du panier vaut « carte-cadeau::<n> », le serveur
  // coupe au « :: » comme pour les créations du studio.
  if (siteConfig.shop?.giftCardPriceCents) {
    items.push({
      key: 'carte-cadeau',
      label: 'Carte cadeau - coque en relief',
      price: siteConfig.shop.giftCardPriceCents,
      image: '/images/carte-cadeau/carte-apercu-400w.webp?v=noel2',
    });
  }
  if (siteConfig.shop?.customCaseReliefPriceCents) {
    items.push({
      key: 'custom-relief',
      label: 'Coque personnalisée - en relief',
      price: siteConfig.shop.customCaseReliefPriceCents,
      image: null,
    });
  }

  return new Response(JSON.stringify({ items }, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      // Lu par un back-office sur un autre domaine.
      'Access-Control-Allow-Origin': '*',
      // Court : le manifeste change à chaque ajout de produit, et il n'est lu
      // que ponctuellement depuis l'admin.
      'Cache-Control': 'public, max-age=300',
    },
  });
};
