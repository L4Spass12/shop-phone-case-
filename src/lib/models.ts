// Pages « coques par modèle » (/coques/<id>/) : les modèles viennent des
// photos générées par l'atelier (src/data/variants.json → _models), donc une
// page n'existe que pour un modèle dont on a les photos de toutes les coques.
import variants from '../data/variants.json';
import aliases from '../data/model-aliases.json';
import siteConfig from '../../site.config.mjs';
import type { Locale } from './i18n';

type Variants = Record<string, Record<string, { plat?: string; relief?: string }>> & { _models: Record<string, string> };
const V = variants as unknown as Variants;

export type PhoneModel = {
  /** Identifiant d'URL : iphone-16-pro-max, galaxy-s25-ultra… */
  id: string;
  /** Libellé du site (sélecteur de modèle, panier) : « Galaxy S25 Ultra ». */
  label: string;
  /** Nom complet pour les textes : « Samsung Galaxy S25 Ultra ». */
  fullName: string;
  brand: 'apple' | 'samsung' | 'honor' | 'xiaomi' | 'google';
  /** Pas de photos de l'atelier pour ce modèle : sa page montre les
   *  visuels des motifs (Honor, Xiaomi, Pixel). */
  noPhotos?: boolean;
  /** Modèle sur commande (catalogue fournisseur) : délai allongé. */
  onDemand?: boolean;
  /** Modèle au même gabarit dont il reprend photos et calques (iPhone 18 Pro
   *  → 17 Pro, voir src/data/model-aliases.json). Libellé du modèle d'origine. */
  sameAs?: string;
};

export const PHONE_MODELS: PhoneModel[] = Object.entries(V._models).map(([id, label]) => {
  const samsung = id.startsWith('galaxy');
  const alias = (aliases as { id: string; from: string }[]).find((a) => a.id === id);
  return {
    id, label, fullName: samsung ? `Samsung ${label}` : label, brand: samsung ? 'samsung' : 'apple',
    ...(alias ? { sameAs: V._models[alias.from] } : {}),
  };
});

/** Marques sur commande qui ont une page par modèle (/coques/honor-400/…),
 *  avec leur page catégorie et leur nom affiché. */
export const ON_DEMAND_BRAND_INFO: Record<string, { category: string; name: Record<Locale, string> }> = {
  // iPhone et Galaxy sans photos de l'atelier (ajout du 13/12/2026).
  apple: { category: 'coques-iphone', name: { fr: 'iPhone', en: 'iPhone', de: 'iPhone' } },
  samsung: { category: 'coques-samsung', name: { fr: 'Samsung Galaxy', en: 'Samsung Galaxy', de: 'Samsung Galaxy' } },
  honor: { category: 'coques-honor', name: { fr: 'Honor', en: 'Honor', de: 'Honor' } },
  xiaomi: { category: 'coques-xiaomi', name: { fr: 'Xiaomi et Redmi', en: 'Xiaomi and Redmi', de: 'Xiaomi und Redmi' } },
  google: { category: 'coques-google-pixel', name: { fr: 'Google Pixel', en: 'Google Pixel', de: 'Google Pixel' } },
};
const ON_DEMAND_PAGE_BRANDS = Object.keys(ON_DEMAND_BRAND_INFO);
const slugify = (label: string) => label.toLowerCase().replace(/\+/g, ' plus').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

type BrandCfg = { id: string; models: ({ label: string } | string)[] };
const toPage = (brandId: string, label: string, onDemand: boolean): PhoneModel => ({
  id: slugify(brandId === 'google' ? `google-${label}` : label),
  label,
  fullName: brandId === 'google' ? `Google ${label}` : brandId === 'samsung' ? `Samsung ${label}` : label,
  brand: brandId as PhoneModel['brand'],
  noPhotos: true,
  onDemand,
});
const photoLabels = new Set(Object.values(V._models));
/** Pages des modèles sans photos (en stock puis sur commande) : ni photos,
 *  ni épingles, juste la page. */
export const ON_DEMAND_PAGE_MODELS: PhoneModel[] = [
  ...((siteConfig.phoneModels?.brands ?? []) as BrandCfg[])
    .filter((b) => ON_DEMAND_PAGE_BRANDS.includes(b.id))
    .flatMap((b) => b.models.map((m) => (typeof m === 'string' ? m : m.label))
      .filter((label) => !photoLabels.has(label))
      .map((label) => toPage(b.id, label, false))),
  ...((siteConfig.phoneModels?.onDemand?.brands ?? []) as BrandCfg[])
    .filter((b) => ON_DEMAND_PAGE_BRANDS.includes(b.id))
    .flatMap((b) => b.models.map((m) => toPage(b.id, typeof m === 'string' ? m : m.label, true))),
// Sécurité : une page sans photos ne prend jamais l'adresse d'une page
// existante (ni d'une autre page sans photos).
].filter((m, i, all) => !(m.id in V._models) && all.findIndex((x) => x.id === m.id) === i);

/** Toutes les pages /coques/<id>/ : modèles en stock puis sur commande. */
export const PAGE_MODELS: PhoneModel[] = [...PHONE_MODELS, ...ON_DEMAND_PAGE_MODELS];

/** Modèles liés dans le pied de page de tout le site : les plus recherchés
 *  seulement (les autres sont liés depuis les pages marque et les pages
 *  modèle de la même marque). Ordre d'affichage. */
const FOOTER_MODEL_IDS = [
  'iphone-17', 'iphone-17-pro', 'iphone-17-pro-max', 'iphone-16', 'iphone-16-pro', 'iphone-15', 'iphone-14', 'iphone-13', 'iphone-11',
  'galaxy-s25', 'galaxy-s25-ultra', 'galaxy-s24', 'galaxy-a16-5g', 'galaxy-a15', 'galaxy-a25-5g', 'galaxy-a55',
  'redmi-note-14-5g', 'redmi-note-15-5g', 'google-pixel-9', 'honor-400',
];
export const FOOTER_MODELS = FOOTER_MODEL_IDS
  .map((id) => PAGE_MODELS.find((m) => m.id === id))
  .filter((m): m is (typeof PAGE_MODELS)[number] => !!m);

/** Modèle facile à confondre (format et module photo différents) : par
 *  défaut un modèle de la même famille (Xiaomi 17 / 17 Pro, Pixel 9 / 9a),
 *  sinon la paire donnée ici. */
const LOOKALIKE: Record<string, string> = {
  'Honor Magic 7 Lite': 'Honor Magic 8 Lite', 'Honor Magic 8 Lite': 'Honor Magic 7 Lite',
};
const family = (label: string) => label
  .replace(/\+$/, '')
  .replace(/( (Pro|Max|Ultra|Plus|Lite|mini|Air|FE|Edge|4G|5G))+$/i, '')
  .replace(/(\d)[ae]$/i, '$1');
export function lookalike(m: PhoneModel): PhoneModel | null {
  const forced = LOOKALIKE[m.label];
  if (forced) return PAGE_MODELS.find((x) => x.label === forced) ?? null;
  const sibs = PAGE_MODELS.filter((x) => x.id !== m.id && x.brand === m.brand && family(x.label) === family(m.label));
  // Modèle de base → sa version Pro (ou la première variante) ; variante → le modèle de base.
  return sibs.find((x) => x.label === family(m.label)) ?? sibs.find((x) => / Pro\b/.test(x.label)) ?? sibs[0] ?? null;
}

/** Modèles qui ont vraiment leurs photos (les alias reprennent celles d'un
 *  autre modèle et n'ont pas de fichiers à eux). */
const ALIAS_FROM = new Map((aliases as { id: string; from: string }[]).map((a) => [a.id, a.from]));
const PHOTO_IDS = new Set(Object.keys(V._models).filter((id) => !ALIAS_FROM.has(id)));
const premier = (ids: string[]) => ids.find((id) => PHOTO_IDS.has(id)) ?? null;

/** Modèle dont on montre les photos pour un libellé du sélecteur : le modèle
 *  lui-même, sinon le plus proche (iPhone 12 Pro → iPhone 12, Galaxy S25+ →
 *  Galaxy S25), pour que TOUTES les cartes montrent le même téléphone.
 *  Autres marques (Xiaomi, Pixel, Honor…) : un Galaxy, au module photo proche. */
export function photoModelId(label: string): string {
  const id = Object.entries(V._models).find(([, l]) => l === label)?.[0];
  if (id) return ALIAS_FROM.get(id) ?? id;
  const ip = /^iPhone (\d+)/i.exec(label);
  if (ip) {
    const n = ip[1];
    const suite = /pro max/i.test(label) ? ['-pro-max', '-pro', '-plus', '']
      : /pro/i.test(label) ? ['-pro', ''] : /plus/i.test(label) ? ['-plus', ''] : [''];
    return premier(suite.map((s) => `iphone-${n}${s}`)) ?? 'iphone-17-pro';
  }
  const s = /^Galaxy S(\d+)/i.exec(label);
  if (s) return premier([...(/ultra/i.test(label) ? [`galaxy-s${s[1]}-ultra`] : []), `galaxy-s${s[1]}`]) ?? (/ultra/i.test(label) ? 'galaxy-s24-ultra' : 'galaxy-s24');
  const a = /^Galaxy A(\d+)/i.exec(label);
  if (a) return Number(a[1]) >= 50 ? 'galaxy-a56-5g' : 'galaxy-a36-5g';
  return 'galaxy-s25';
}

/** Tous les libellés du sélecteur (catalogue et modèles sur commande), avec
 *  le modèle dont on montre les photos. */
export const PHOTO_ID_BY_LABEL: Record<string, string> = Object.fromEntries(
  [
    ...(siteConfig.phoneModels?.brands ?? []).flatMap((b: { models: { label: string }[] }) => b.models.map((m) => m.label)),
    ...(siteConfig.phoneModels?.onDemand?.brands ?? []).flatMap((b: { models: string[] }) => b.models),
  ].map((label: string) => [label, photoModelId(label)]),
);

/** « l'iPhone 17 », « le Galaxy S25 ». */
const leFr = (label: string) => (/^[aeiouyh]/i.test(label) ? `l'${label}` : `le ${label}`);

/** Photo d'une coque sur ce modèle (rendu à plat), ou null. */
export function modelPhoto(productSlug: string, modelId: string): string | null {
  return V[productSlug]?.[modelId]?.plat ?? null;
}

/** Textes des pages modèle, par langue. Volontairement sans parler de
 *  personnalisation : ces pages répondent à « coque <modèle> ». */
/** Première formule qui tient dans la limite (titre : avant « | Moroji »,
 *  coupé par Google vers 60 caractères ; description : ~160). */
const fit = (max: number, ...c: string[]) => c.find((x) => x.length <= max) ?? c[c.length - 1];
const T_MAX = 52;
const D_MAX = 158;

export const MODEL_TEXT: Record<Locale, {
  title: (m: PhoneModel) => string;
  h1: (m: PhoneModel) => string;
  description: (m: PhoneModel, n: number) => string;
  intro: (m: PhoneModel, n: number) => string;
  count: (n: number) => string;
  from: (price: string) => string;
  faqTitle: string;
  faq: (m: PhoneModel) => { q: string; a: string }[];
  otherModels: string;
  home: string;
  shop: string;
  /** Titre de la liste des modèles dans le pied de page. */
  footer: string;
}> = {
  fr: {
    title: (m) => fit(T_MAX, `Coques ${m.fullName} imprimées en France`, `Coques ${m.fullName} personnalisées`, `Coque ${m.fullName}`),
    h1: (m) => `Coques ${m.fullName}`,
    description: (m, n) => `${n} coques pour ${m.fullName} : animaux, fleurs, citations, motifs… Imprimées à l'unité en France, à plat ou en relief. Livraison suivie.`,
    intro: (m, n) => `Toutes nos coques pour ${m.fullName}, soit ${n} designs, ${m.sameAs ? `présentées sur ${leFr(m.sameAs)}, au gabarit identique` : `photographiées sur ${leFr(m.label)} lui-même`}. Chaque coque transparente est moulée pour ce modèle et imprimée à l'unité dans notre atelier en France, à plat ou en relief.`,
    count: (n) => `${n} coque${n > 1 ? 's' : ''}`,
    from: (p) => `À partir de ${p}`,
    faqTitle: 'Questions fréquentes',
    faq: (m) => [
      { q: `Ces coques sont-elles bien compatibles avec mon ${m.label} ?`, a: `Oui : toutes les coques de cette page sont moulées pour le ${m.fullName}, et uniquement lui. Vérifiez le nom exact de votre téléphone dans ${m.brand === 'apple' ? 'Réglages, Général, Informations' : 'Paramètres, À propos du téléphone'} avant de commander.` },
      { q: 'Quelle différence entre l’impression à plat et en relief ?', a: 'À plat, l’encre affleure la coque : surface lisse et couleurs franches. En relief, l’encre est déposée en plusieurs couches : le motif se sent sous le doigt.' },
      { q: 'Quel est le délai de livraison ?', a: 'Chaque coque est imprimée à la commande puis expédiée sous 1 à 2 jours ouvrés, puis livrée par La Poste en 3 jours ouvrés à domicile en France. En point relais, comptez 4 à 7 jours ouvrés au total.' },
    ],
    otherModels: 'Autres modèles',
    home: 'Accueil',
    shop: 'Boutique',
    footer: 'Coques par modèle',
  },
  en: {
    title: (m) => fit(T_MAX, `${m.fullName} cases printed in France`, `Personalised ${m.fullName} cases`, `${m.fullName} cases`),
    h1: (m) => `${m.fullName} cases`,
    description: (m, n) => `${n} cases for the ${m.fullName}: animals, flowers, quotes, patterns… Printed one at a time in France, flat or raised. Tracked shipping.`,
    intro: (m, n) => `All our cases for the ${m.fullName}, ${n} designs in all, ${m.sameAs ? `shown on the ${m.sameAs}, which has the same dimensions` : `photographed on the ${m.label} itself`}. Each clear case is moulded for this model and printed one at a time in our workshop in France, flat or raised.`,
    count: (n) => `${n} case${n > 1 ? 's' : ''}`,
    from: (p) => `From ${p}`,
    faqTitle: 'Frequently asked questions',
    faq: (m) => [
      { q: `Will these cases fit my ${m.label}?`, a: `Yes: every case on this page is moulded for the ${m.fullName}, and only for it. Check the exact name of your phone in ${m.brand === 'apple' ? 'Settings, General, About' : 'Settings, About phone'} before ordering.` },
      { q: 'What is the difference between flat and raised printing?', a: 'Flat printing sits flush with the case: smooth surface, bold colours. Raised printing builds the ink up in several layers, so you can feel the design under your finger.' },
      { q: 'How long is delivery?', a: 'Each case is printed to order and shipped within 1 to 2 working days. Delivery times depend on your country.' },
    ],
    otherModels: 'Other models',
    home: 'Home',
    shop: 'Shop',
    footer: 'Cases by model',
  },
  de: {
    title: (m) => fit(T_MAX, `${m.fullName} Hüllen, in Frankreich bedruckt`, `${m.fullName} Hüllen personalisiert`, `${m.fullName} Hüllen`),
    h1: (m) => `${m.fullName} Hüllen`,
    description: (m, n) => `${n} Hüllen für das ${m.fullName}: Tiere, Blumen, Sprüche, Muster… Einzeln in Frankreich bedruckt, flach oder mit Relief.`,
    intro: (m, n) => `Alle unsere Hüllen für das ${m.fullName}, insgesamt ${n} Designs, ${m.sameAs ? `gezeigt am ${m.sameAs} mit identischen Maßen` : `fotografiert am ${m.label} selbst`}. Jede transparente Hülle ist für dieses Modell geformt und wird einzeln in unserem Atelier in Frankreich bedruckt, flach oder mit Relief.`,
    count: (n) => `${n} ${n > 1 ? 'Hüllen' : 'Hülle'}`,
    from: (p) => `Ab ${p}`,
    faqTitle: 'Häufige Fragen',
    faq: (m) => [
      { q: `Passen diese Hüllen auf mein ${m.label}?`, a: `Ja: Alle Hüllen auf dieser Seite sind für das ${m.fullName} geformt, und nur dafür. Prüfe vor der Bestellung den genauen Namen deines Handys unter ${m.brand === 'apple' ? 'Einstellungen, Allgemein, Info' : 'Einstellungen, Telefoninfo'}.` },
      { q: 'Was ist der Unterschied zwischen flachem Druck und Relief?', a: 'Beim flachen Druck liegt die Farbe bündig auf der Hülle: glatte Oberfläche, kräftige Farben. Beim Relief wird die Farbe in mehreren Schichten aufgetragen, das Motiv ist fühlbar.' },
      { q: 'Wie lange dauert die Lieferung?', a: 'Jede Hülle wird auf Bestellung bedruckt und innerhalb von 1 bis 2 Werktagen verschickt. Die Lieferzeit hängt von deinem Land ab.' },
    ],
    otherModels: 'Weitere Modelle',
    home: 'Startseite',
    shop: 'Shop',
    footer: 'Hüllen nach Modell',
  },
};

/** Textes des pages des modèles sur commande (Honor) : pas de photos sur le
 *  téléphone, donc on le dit, on annonce le délai et on pousse le studio. */
export const ON_DEMAND_TEXT: Record<Locale, {
  title: (m: PhoneModel) => string;
  description: (m: PhoneModel, n: number) => string;
  intro: (m: PhoneModel, n: number) => string;
  cta: (m: PhoneModel) => string;
  lookalike: (m: PhoneModel, other: string) => string;
  imageNote: (m: PhoneModel) => string;
  faq: (m: PhoneModel) => { q: string; a: string }[];
  brandPage: (brand: string) => string;
}> = {
  fr: {
    title: (m) => fit(T_MAX, `Coque ${m.fullName} : motifs exclusifs ou personnalisée`, `Coque ${m.fullName} à motifs ou personnalisée`, `Coque ${m.fullName} personnalisée`, `Coque ${m.fullName}`),
    description: (m, n) => fit(D_MAX, `${n} coques pour ${m.fullName} : fleurs, animaux, estampes japonaises, citations… ou votre photo. Imprimées à l'unité en France, livraison suivie.`, `${n} coques pour ${m.fullName} : fleurs, animaux, estampes, citations… ou votre photo. Imprimées à l'unité en France.`),
    intro: (m, n) => `Tous nos motifs existent pour le ${m.fullName}, soit ${n} designs, et vous pouvez aussi créer la vôtre avec vos photos. Chaque coque transparente est moulée pour le ${m.fullName}, avec la découpe de son module photo, puis imprimée à l'unité dans notre atelier en France.`,
    cta: (m) => `Créer ma coque ${m.fullName} avec mes photos`,
    lookalike: (m, o) => `Attention à ne pas confondre le ${m.fullName} et le ${o} : ils n'ont pas le même format ni le même module photo, une coque de l'un ne va pas sur l'autre.`,
    imageNote: (m) => `Les visuels montrent le motif. Votre coque est fabriquée au format du ${m.fullName}.`,
    faq: (m) => [
      { q: `Ces coques sont-elles bien compatibles avec mon ${m.fullName} ?`, a: `Oui : choisissez « ${m.label} » sur la fiche produit, la coque est moulée pour ce modèle et uniquement lui. Le nom exact de votre téléphone se trouve dans ${m.brand === 'apple' ? 'Réglages, Général, Informations' : 'Paramètres, puis « À propos du téléphone »'}.` },
      { q: `Quel est le délai pour une coque ${m.fullName} ?`, a: `Chaque coque est imprimée à la commande puis expédiée sous 1 à 2 jours ouvrés, et livrée par La Poste en 3 jours ouvrés à domicile en France. En point relais, comptez 4 à 7 jours ouvrés au total.` },
      { q: `Puis-je mettre ma propre photo sur une coque ${m.fullName} ?`, a: `Oui : le studio de personnalisation fonctionne pour le ${m.fullName}. Photos, prénom, collage ou texte, avec un aperçu avant de commander.` },
      { q: 'Comment la coque est-elle imprimée ?', a: 'Le motif est imprimé à l’unité au dos d’une coque transparente, dans notre atelier en France. Les boutons, le port de charge et le module photo restent accessibles.' },
    ],
    brandPage: (b) => `Toutes les coques ${b}`,
  },
  en: {
    title: (m) => fit(T_MAX, `${m.fullName} case: exclusive designs or personalised`, `${m.fullName} case: designs or personalised`, `Personalised ${m.fullName} case`, `${m.fullName} case`),
    description: (m, n) => fit(D_MAX, `${n} cases for the ${m.fullName}: flowers, animals, Japanese prints, quotes… or your own photo. Printed one at a time in France, tracked shipping.`, `${n} cases for the ${m.fullName}: flowers, animals, Japanese prints, quotes… or your own photo. Printed one at a time in France.`),
    intro: (m, n) => `Every design we make is available for the ${m.fullName}, ${n} in all, and you can also create your own with your photos. Each clear case is moulded for the ${m.fullName}, with the cut-out for its camera module, then printed one at a time in our workshop in France.`,
    cta: (m) => `Create my ${m.fullName} case with my photos`,
    lookalike: (m, o) => `Don't mix up the ${m.fullName} and the ${o}: they don't share the same size or camera module, so a case for one won't fit the other.`,
    imageNote: (m) => `The pictures show the design. Your case is made to the ${m.fullName}'s exact size.`,
    faq: (m) => [
      { q: `Will these cases fit my ${m.fullName}?`, a: `Yes: pick "${m.label}" on the product page and the case is moulded for that model only. You can find your phone's exact name in ${m.brand === 'apple' ? 'Settings, General, About' : 'Settings, then About phone'}.` },
      { q: `How long does a ${m.fullName} case take?`, a: 'Each case is printed to order and shipped within 1 to 2 working days. Delivery times depend on your country.' },
      { q: `Can I put my own photo on a ${m.fullName} case?`, a: `Yes: the design studio works for the ${m.fullName}. Photos, a name, a collage or text, with a preview before you order.` },
      { q: 'How is the case printed?', a: 'The design is printed one at a time on the back of a clear case, in our workshop in France. Buttons, charging port and camera module stay accessible.' },
    ],
    brandPage: (b) => `All ${b} cases`,
  },
  de: {
    title: (m) => fit(T_MAX, `${m.fullName} Hülle: exklusive Motive oder personalisiert`, `${m.fullName} Hülle: Motive oder personalisiert`, `${m.fullName} Hülle personalisiert`, `${m.fullName} Hülle`),
    description: (m, n) => fit(D_MAX, `${n} Hüllen für das ${m.fullName}: Blumen, Tiere, japanische Drucke, Sprüche… oder dein eigenes Foto. Einzeln in Frankreich bedruckt, Versand mit Sendungsverfolgung.`, `${n} Hüllen für das ${m.fullName}: Blumen, Tiere, japanische Drucke, Sprüche… oder dein eigenes Foto. Einzeln in Frankreich bedruckt.`, `${n} Hüllen für das ${m.fullName}: Blumen, Tiere, Sprüche… oder dein eigenes Foto. Einzeln in Frankreich bedruckt.`),
    intro: (m, n) => `Jedes unserer Motive gibt es für das ${m.fullName}, insgesamt ${n} Designs, und du kannst auch deine eigene Hülle mit deinen Fotos gestalten. Jede transparente Hülle ist für das ${m.fullName} geformt, mit Aussparung für das Kameramodul, und wird einzeln in unserem Atelier in Frankreich bedruckt.`,
    cta: (m) => `Meine ${m.fullName} Hülle mit meinen Fotos gestalten`,
    lookalike: (m, o) => `Verwechsle das ${m.fullName} nicht mit dem ${o}: Größe und Kameramodul sind unterschiedlich, eine Hülle für das eine passt nicht auf das andere.`,
    imageNote: (m) => `Die Bilder zeigen das Motiv. Deine Hülle wird im Format des ${m.fullName} gefertigt.`,
    faq: (m) => [
      { q: `Passen diese Hüllen auf mein ${m.fullName}?`, a: `Ja: Wähle „${m.label}“ auf der Produktseite, die Hülle wird nur für dieses Modell geformt. Den genauen Namen deines Handys findest du unter ${m.brand === 'apple' ? 'Einstellungen, Allgemein, Info' : 'Einstellungen, Telefoninfo'}.` },
      { q: `Wie lange dauert eine ${m.fullName} Hülle?`, a: 'Jede Hülle wird auf Bestellung bedruckt und innerhalb von 1 bis 2 Werktagen verschickt. Die Lieferzeit hängt von deinem Land ab.' },
      { q: `Kann ich mein eigenes Foto auf eine ${m.fullName} Hülle drucken?`, a: `Ja: Das Gestaltungsstudio funktioniert für das ${m.fullName}. Fotos, ein Name, eine Collage oder Text, mit Vorschau vor der Bestellung.` },
      { q: 'Wie wird die Hülle bedruckt?', a: 'Das Motiv wird einzeln auf die Rückseite einer transparenten Hülle gedruckt, in unserem Atelier in Frankreich. Tasten, Ladeanschluss und Kameramodul bleiben frei.' },
    ],
    brandPage: (b) => `Alle ${b} Hüllen`,
  },
};

/** Modèles d'une marque : en stock (pages modèle, photos) et sur commande. */
export function brandModels(brandId: string): { inStock: string[]; onDemand: string[] } {
  const inStock = ((siteConfig.phoneModels?.brands ?? []) as { id: string; models: { label: string }[] }[])
    .filter((b) => b.id === brandId).flatMap((b) => b.models.map((m) => m.label));
  const onDemand = ((siteConfig.phoneModels?.onDemand?.brands ?? []) as { id: string; models: string[] }[])
    .filter((b) => b.id === brandId).flatMap((b) => b.models);
  return { inStock, onDemand };
}

/** Vignette d'une coque pour une page marque : photo sur le modèle donné si
 *  elle existe, sinon l'image principale. */
export function cardImage(productSlug: string, image: string, modelId?: string): { src: string; srcset?: string } {
  const photo = modelId ? modelPhoto(productSlug, modelId) : null;
  if (!photo) return { src: image };
  return { src: photo, srcset: `${photo.replace(/\.webp$/, '-500w.webp')} 500w, ${photo} 1000w` };
}
