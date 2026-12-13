// Pages d'atterrissage thématiques (gabarit ThemeLanding.astro) :
//   /coque-japonaise/        recherches « coque japonaise », « coque sakura »
//   /coque-fete-des-meres/   « cadeau fête des mères », « coque maman »
//   /coque-meilleure-amie/   « cadeau meilleure amie », « coque best friend »
//
// Textes : **mot** = gras, [libellé](/chemin/) = lien (préfixé par la langue),
// {flat} / {relief} = prix de la coque à plat / en relief.
import type { Locale } from './i18n';

export type ThemeSlug = 'coque-japonaise' | 'coque-fete-des-meres' | 'coque-meilleure-amie';

type Texts = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  price: string;
  heroAlt: string;
  productsTitle: string;
  productsText: string;
  productsAll: string;
  ideasTitle: string;
  ideas: [string, string][];
  videosTitle?: string;
  videosText?: string;
  reliefTitle: string;
  reliefText: string;
  deadlineTitle?: string;
  deadlineText?: string;
  faqTitle: string;
  faq: [string, string][];
  more: string;
  home: string;
  parent: string;
};

export type ThemeConfig = {
  slug: ThemeSlug;
  /** Page parente du fil d'Ariane. */
  parentPath: string;
  /** Bouton principal et secondaire. */
  primaryPath: string;
  secondaryPath: string;
  /** Visuel d'en-tête : vidéo de l'atelier, image, ou mosaïque des produits. */
  /** mosaic : 4 coques choisies (slugs), affichées en mosaïque. */
  hero: { video: string } | { image: string; width: number; height: number } | { mosaic: string[] };
  /** Coques montrées : catégories du catalogue, classées par ventes. */
  categories: string[];
  productCount: number;
  /** Lien « voir tout ». */
  allPath: string;
  /** Vidéos de l'atelier (ids atelier-<id>) montrées en bande. */
  clips?: string[];
  /** Fête à date : bloc « commandez avant » affiché jusqu'à cette date. */
  deadline?: Partial<Record<Locale, string>>;
  texts: Record<Locale, Texts>;
};

export const THEME_LANDINGS: Record<ThemeSlug, ThemeConfig> = {
  'coque-japonaise': {
    slug: 'coque-japonaise',
    parentPath: '/boutique/',
    primaryPath: '/product-category/coques-zen/',
    secondaryPath: '/coque-en-relief/',
    hero: { video: 'japon-bleu' },
    categories: ['coques-zen'],
    productCount: 12,
    allPath: '/product-category/coques-zen/',
    clips: ['koi', 'riviere-sakura', 'pics-bleus', 'paysage-sakura'],
    texts: {
      fr: {
        title: 'Coque japonaise : sakura, carpes koï, estampes',
        description: 'Coques de style japonais : cerisiers en fleurs, carpes koï, grues, vagues et estampes. Imprimées à l’unité en France, à plat ou en relief, dès {flat}.',
        eyebrow: 'Collection Japon',
        h1: 'Coque japonaise',
        intro: 'Cerisiers en fleurs, **carpes koï**, grues en plein vol, vagues et montagnes dans la brume : nos **coques japonaises** s’inspirent des estampes et des paysages d’Asie. Ce sont nos motifs les plus aimés, et ceux qui prennent le mieux le relief : chaque pétale et chaque vague se sentent sous les doigts.',
        ctaPrimary: 'Voir les coques japonaises',
        ctaSecondary: 'Découvrir le relief',
        price: '{relief} en relief · {flat} à plat · iPhone, Samsung, Xiaomi, Pixel, Honor',
        heroAlt: 'Coque Japon Bleu en relief, filmée en main à l’atelier',
        productsTitle: 'Nos coques japonaises les plus vendues',
        productsText: 'Toutes existent à plat ou en relief, pour votre modèle exact de téléphone.',
        productsAll: 'Voir toute la collection Zen & estampes',
        ideasTitle: 'Les motifs de la collection',
        ideas: [
          ['Sakura', 'Les **cerisiers en fleurs** du printemps japonais : [Paysage Sakura](/product/coque-paysage-sakura/), [Rivière de Sakura](/product/coque-riviere-sakura/), [Fuji et Cerisiers](/product/coque-fuji-sakura/).'],
          ['Carpes koï', 'Symbole de persévérance et de chance au Japon : [Carpes Koï](/product/coque-koi/), [Lotus et Koï Lilas](/product/coque-lotus-koi-lilas/).'],
          ['Grues', 'Oiseau de la longévité, souvent offert en porte-bonheur : [Grues Dorées](/product/coque-grues-dorees/), [Envol de Grues](/product/coque-envol-grues/), [Grues et Sakura](/product/coque-grues-sakura/).'],
          ['Vagues et montagnes', 'Dans l’esprit des grandes estampes : [Japon Bleu](/product/coque-japon-bleu/), [Pics Bleus](/product/coque-pics-bleus/), [Vague Dorée](/product/coque-vague-doree/).'],
        ],
        videosTitle: 'Nos coques japonaises en vrai',
        videosText: 'Filmées en main à l’atelier, au ralenti. Touchez une vidéo pour voir la coque.',
        reliefTitle: 'Le style japonais, en relief',
        reliefText: 'Les estampes sont faites de traits, de vagues et de pétales : en relief, l’encre est déposée en plusieurs couches et chaque détail ressort de la coque. Voir notre [coque en relief](/coque-en-relief/).',
        faqTitle: 'Questions fréquentes sur la coque japonaise',
        faq: [
          ['Quels motifs japonais proposez-vous ?', 'Cerisiers en fleurs (sakura), carpes koï, grues, vagues, mont Fuji, pavillons et paysages de montagne dans la brume, ainsi que quelques dragons et palais inspirés de l’Asie. Toute la collection est dans la catégorie Zen & estampes.'],
          ['Combien coûte une coque japonaise ?', '{flat} à plat et {relief} en relief, quel que soit le motif.'],
          ['Pour quels téléphones ?', 'iPhone, Samsung Galaxy, Xiaomi et Redmi, Google Pixel et Honor. Choisissez votre modèle exact sur la fiche de la coque : elle est fabriquée pour lui.'],
          ['Peut-on mettre son prénom sur une coque japonaise ?', 'Oui : dans notre studio, vous pouvez ajouter un prénom ou une phrase, dans une police de votre choix, par-dessus votre propre photo ou un fond.'],
          ['En combien de temps la reçoit-on ?', 'Chaque coque est imprimée à la commande puis expédiée sous 1 à 2 jours ouvrés, et livrée par La Poste en 3 jours ouvrés à domicile en France. En point relais, comptez 4 à 7 jours ouvrés au total.'],
        ],
        more: 'À voir aussi : [coque en relief](/coque-en-relief/) · [coque personnalisée](/coque-personnalisee/)',
        home: 'Accueil',
        parent: 'Boutique',
      },
      en: {
        title: 'Japanese phone case: sakura, koi, prints',
        description: 'Japanese-style phone cases: cherry blossoms, koi carp, cranes, waves and prints. Printed one at a time in France, flat or raised, from {flat}.',
        eyebrow: 'Japan collection',
        h1: 'Japanese phone case',
        intro: 'Cherry blossoms, **koi carp**, cranes in flight, waves and misty mountains: our **Japanese phone cases** are inspired by prints and landscapes from Asia. They are our best-loved designs, and the ones that look best raised: you can feel every petal and every wave.',
        ctaPrimary: 'See Japanese cases',
        ctaSecondary: 'Discover raised printing',
        price: '{relief} raised · {flat} flat · iPhone, Samsung, Xiaomi, Pixel, Honor',
        heroAlt: 'Raised Blue Japan case, filmed in hand in our workshop',
        productsTitle: 'Our best-selling Japanese cases',
        productsText: 'All available flat or raised, for your exact phone model.',
        productsAll: 'See the whole Zen & prints collection',
        ideasTitle: 'Designs in the collection',
        ideas: [
          ['Sakura', 'The **cherry blossoms** of Japanese spring: [Sakura Landscape](/product/coque-paysage-sakura/), [Sakura River](/product/coque-riviere-sakura/), [Fuji and Cherry Blossoms](/product/coque-fuji-sakura/).'],
          ['Koi carp', 'A symbol of perseverance and luck in Japan: [Koi Carp](/product/coque-koi/), [Lilac Lotus and Koi](/product/coque-lotus-koi-lilas/).'],
          ['Cranes', 'The bird of longevity, often given as a lucky charm: [Golden Cranes](/product/coque-grues-dorees/), [Flight of Cranes](/product/coque-envol-grues/), [Cranes and Sakura](/product/coque-grues-sakura/).'],
          ['Waves and mountains', 'In the spirit of the great prints: [Blue Japan](/product/coque-japon-bleu/), [Blue Peaks](/product/coque-pics-bleus/), [Golden Wave](/product/coque-vague-doree/).'],
        ],
        videosTitle: 'Our Japanese cases for real',
        videosText: 'Filmed in hand in our workshop, in slow motion. Tap a video to see the case.',
        reliefTitle: 'Japanese style, raised',
        reliefText: 'Prints are made of lines, waves and petals: raised, the ink is built up in several layers and every detail stands out from the case. See our [raised phone case](/coque-en-relief/).',
        faqTitle: 'Japanese phone case FAQ',
        faq: [
          ['Which Japanese designs do you offer?', 'Cherry blossoms (sakura), koi carp, cranes, waves, Mount Fuji, pavilions and misty mountain landscapes, plus a few dragons and palaces inspired by Asia. The whole collection is in the Zen & prints category.'],
          ['How much does a Japanese case cost?', '{flat} flat and {relief} raised, whatever the design.'],
          ['Which phones?', 'iPhone, Samsung Galaxy, Xiaomi and Redmi, Google Pixel and Honor. Pick your exact model on the product page: the case is made for it.'],
          ['Can I add a name to a Japanese case?', 'Yes: in our studio you can add a name or a phrase, in the font of your choice, over your own photo or a background.'],
          ['How fast will it arrive?', 'Each case is printed to order and shipped within 1 to 2 working days. Delivery times depend on your country.'],
        ],
        more: 'See also: [raised phone case](/coque-en-relief/) · [custom case](/coque-personnalisee/)',
        home: 'Home',
        parent: 'Shop',
      },
      de: {
        title: 'Japanische Handyhülle: Sakura, Koi, Holzschnitte',
        description: 'Hüllen im japanischen Stil: Kirschblüten, Koi-Karpfen, Kraniche, Wellen und Holzschnitte. Einzeln in Frankreich gedruckt, flach oder mit Relief, ab {flat}.',
        eyebrow: 'Japan-Kollektion',
        h1: 'Japanische Handyhülle',
        intro: 'Kirschblüten, **Koi-Karpfen**, fliegende Kraniche, Wellen und Berge im Nebel: Unsere **japanischen Handyhüllen** sind von Holzschnitten und Landschaften Asiens inspiriert. Es sind unsere beliebtesten Motive, und mit Relief wirken sie am schönsten: Jedes Blütenblatt und jede Welle ist fühlbar.',
        ctaPrimary: 'Japanische Hüllen ansehen',
        ctaSecondary: 'Reliefdruck entdecken',
        price: '{relief} mit Relief · {flat} flach · iPhone, Samsung, Xiaomi, Pixel, Honor',
        heroAlt: 'Hülle Blaues Japan mit Relief, im Atelier in der Hand gefilmt',
        productsTitle: 'Unsere meistverkauften japanischen Hüllen',
        productsText: 'Alle flach oder mit Relief erhältlich, für dein genaues Handymodell.',
        productsAll: 'Die ganze Kollektion Zen & Holzschnitte ansehen',
        ideasTitle: 'Die Motive der Kollektion',
        ideas: [
          ['Sakura', 'Die **Kirschblüten** des japanischen Frühlings: [Sakura-Landschaft](/product/coque-paysage-sakura/), [Sakura-Fluss](/product/coque-riviere-sakura/), [Fuji und Kirschblüten](/product/coque-fuji-sakura/).'],
          ['Koi-Karpfen', 'In Japan ein Symbol für Ausdauer und Glück: [Koi-Karpfen](/product/coque-koi/), [Lotus und Koi Flieder](/product/coque-lotus-koi-lilas/).'],
          ['Kraniche', 'Der Vogel der Langlebigkeit, gern als Glücksbringer verschenkt: [Goldene Kraniche](/product/coque-grues-dorees/), [Kranichflug](/product/coque-envol-grues/), [Kraniche und Sakura](/product/coque-grues-sakura/).'],
          ['Wellen und Berge', 'Im Geist der großen Holzschnitte: [Blaues Japan](/product/coque-japon-bleu/), [Blaue Gipfel](/product/coque-pics-bleus/), [Goldene Welle](/product/coque-vague-doree/).'],
        ],
        videosTitle: 'Unsere japanischen Hüllen in echt',
        videosText: 'Im Atelier in der Hand gefilmt, in Zeitlupe. Tippe auf ein Video, um die Hülle zu sehen.',
        reliefTitle: 'Japanischer Stil mit Relief',
        reliefText: 'Holzschnitte bestehen aus Linien, Wellen und Blüten: Mit Relief wird die Tinte in mehreren Schichten aufgetragen und jedes Detail tritt hervor. Siehe unsere [Handyhülle mit Relief](/coque-en-relief/).',
        faqTitle: 'Häufige Fragen zur japanischen Handyhülle',
        faq: [
          ['Welche japanischen Motive gibt es?', 'Kirschblüten (Sakura), Koi-Karpfen, Kraniche, Wellen, der Fuji, Pavillons und Berglandschaften im Nebel, dazu einige von Asien inspirierte Drachen und Paläste. Die ganze Kollektion findest du in der Kategorie Zen & Holzschnitte.'],
          ['Was kostet eine japanische Hülle?', '{flat} flach und {relief} mit Relief, egal welches Motiv.'],
          ['Für welche Handys?', 'iPhone, Samsung Galaxy, Xiaomi und Redmi, Google Pixel und Honor. Wähle dein genaues Modell auf der Produktseite: Die Hülle wird dafür gefertigt.'],
          ['Kann ich einen Namen hinzufügen?', 'Ja: In unserem Studio kannst du einen Namen oder einen Satz in der Schrift deiner Wahl hinzufügen, über deinem eigenen Foto oder einem Hintergrund.'],
          ['Wie schnell kommt sie an?', 'Jede Hülle wird auf Bestellung bedruckt und innerhalb von 1 bis 2 Werktagen verschickt. Die Lieferzeit hängt von deinem Land ab.'],
        ],
        more: 'Siehe auch: [Handyhülle mit Relief](/coque-en-relief/) · [personalisierte Hülle](/coque-personnalisee/)',
        home: 'Startseite',
        parent: 'Shop',
      },
    },
  },

  'coque-fete-des-meres': {
    slug: 'coque-fete-des-meres',
    parentPath: '/coque-personnalisee/',
    primaryPath: '/personnaliser/?tpl=pelemele',
    secondaryPath: '/product-category/coques-fleurs/',
    hero: { mosaic: ['coque-lys-pastel', 'coque-eglantier-papillons', 'coque-mains-fleurs', 'coque-peches-fleuries'] },
    categories: ['coques-fleurs'],
    productCount: 8,
    allPath: '/product-category/coques-fleurs/',
    deadline: { fr: '2027-05-19', de: '2027-04-26', en: '2027-02-22' },
    texts: {
      fr: {
        title: 'Coque fête des mères personnalisée avec vos photos',
        description: 'Cadeau fête des mères : une coque de téléphone avec les photos de ses enfants, leurs prénoms ou un motif fleuri. Imprimée à l’unité en France, dès {flat}.',
        eyebrow: 'Fête des mères · 30 mai 2027',
        h1: 'Coque fête des mères',
        intro: 'Un cadeau qu’elle aura sous la main tous les jours : une **coque personnalisée** avec les photos de ses enfants, leurs prénoms, une date qui compte, ou l’un de nos motifs fleuris. Vous la créez en quelques minutes dans notre studio, nous l’imprimons à l’unité dans notre atelier en France.',
        ctaPrimary: 'Créer sa coque avec nos photos',
        ctaSecondary: 'Voir les coques fleuries',
        price: 'Dès {flat}, {relief} en relief · iPhone, Samsung, Xiaomi, Pixel, Honor',
        heroAlt: 'Coques fleuries Moroji, idées cadeaux pour la fête des mères',
        productsTitle: 'Nos coques fleuries préférées des mamans',
        productsText: 'Pour offrir sans rien créer : des motifs exclusifs, à plat ou en relief.',
        productsAll: 'Voir toutes les coques Fleurs & nature',
        ideasTitle: 'Des idées de coques pour maman',
        ideas: [
          ['Les photos des enfants', 'Jusqu’à 17 photos façon Polaroid avec le modèle [Polaroid](/coque-polaroid/), ou trois grandes avec le [pêle-mêle](/coque-pele-mele/).'],
          ['Leurs prénoms', 'Les prénoms des enfants, des initiales ou « Maman » dans une belle écriture manuscrite : voir la [coque prénom](/coque-prenom/).'],
          ['Une date qui compte', 'Une date de naissance, un souvenir de vacances, avec une légende écrite à la main sous chaque photo.'],
          ['Un motif fleuri', 'Pour celles qui aiment les fleurs : pivoines, cerisiers, roses, en relief pour un rendu plus travaillé.'],
          ['De la part de toute la famille', 'Une photo de groupe et un petit mot de chacun : un cadeau commun qui fait plaisir.'],
          ['Pour la future maman', 'Une échographie, les initiales du bébé et une date : un souvenir tout doux pour une première fête des mères.'],
        ],
        reliefTitle: 'Le relief, pour un cadeau plus travaillé',
        reliefText: 'En relief ({relief}), l’encre est déposée en plusieurs couches : les fleurs, les cadres et les prénoms se sentent sous le doigt. Voir notre [coque en relief](/coque-en-relief/).',
        deadlineTitle: 'Pour la recevoir à temps',
        deadlineText: 'La fête des mères tombe le **dimanche 30 mai 2027** en France. Pour une livraison à domicile à temps, commandez **avant le {deadline}**.',
        faqTitle: 'Questions fréquentes sur la coque fête des mères',
        faq: [
          ['Quand est la fête des mères 2027 ?', 'En France, le dimanche 30 mai 2027.'],
          ['Combien coûte une coque personnalisée pour la fête des mères ?', '{flat} à plat et {relief} en relief, quel que soit le nombre de photos.'],
          ['Je ne connais pas son modèle de téléphone, comment faire ?', 'Sur iPhone, il se trouve dans Réglages, Général, Informations ; sur Android, dans Paramètres, À propos du téléphone. Le modèle exact compte : la coque est fabriquée pour lui.'],
          ['Mes photos ne sont pas parfaites, est-ce grave ?', 'Une photo prise avec un smartphone récent suffit. En cas de doute, l’onglet Aide du studio vous permet d’envoyer vos photos : notre atelier prépare le design pour vous (6,90 €, ajoutés seulement si vous commandez).'],
          ['En combien de temps la reçoit-on ?', 'Elle est imprimée et expédiée sous 1 à 2 jours ouvrés, puis livrée par La Poste en 3 jours ouvrés à domicile en France, ou 4 à 7 jours ouvrés au total en point relais.'],
          ['Peut-on la retourner ?', 'Une coque personnalisée est fabriquée pour une seule personne : comme le prévoit la loi, elle ne bénéficie pas du droit de rétractation. En cas de défaut d’impression, nous la refaisons.'],
        ],
        more: 'Autres idées : [coque Polaroid](/coque-polaroid/) · [coque prénom](/coque-prenom/) · [coque en relief](/coque-en-relief/)',
        home: 'Accueil',
        parent: 'Coque personnalisée',
      },
      en: {
        title: 'Custom Mother’s Day phone case with your photos',
        description: 'Mother’s Day gift: a phone case with her children’s photos, their names or a floral design. Printed one at a time in France, from {flat}.',
        eyebrow: 'Mother’s Day',
        h1: 'Mother’s Day phone case',
        intro: 'A gift she will have in her hand every day: a **custom phone case** with her children’s photos, their names, a date that matters, or one of our floral designs. Create it in a few minutes in our studio; we print it one at a time in our workshop in France.',
        ctaPrimary: 'Create a case with our photos',
        ctaSecondary: 'See floral cases',
        price: 'From {flat}, {relief} raised · iPhone, Samsung, Xiaomi, Pixel, Honor',
        heroAlt: 'Moroji floral cases, Mother’s Day gift ideas',
        productsTitle: 'Floral cases mums love',
        productsText: 'To give without creating anything: exclusive designs, flat or raised.',
        productsAll: 'See all Flowers & nature cases',
        ideasTitle: 'Case ideas for mum',
        ideas: [
          ['The kids’ photos', 'Up to 17 Polaroid-style photos with the [Polaroid](/coque-polaroid/) template, or three large ones with the [collage](/coque-pele-mele/).'],
          ['Their names', 'The children’s names, initials or “Mum” in beautiful handwriting: see the [name case](/coque-prenom/).'],
          ['A date that matters', 'A birthday, a holiday memory, with a handwritten caption under each photo.'],
          ['A floral design', 'For flower lovers: peonies, cherry blossoms, roses, raised for a more crafted look.'],
          ['From the whole family', 'A group photo and a little word from everyone: a shared gift that always pleases.'],
          ['For a mum-to-be', 'A scan, the baby’s initials and a date: a sweet keepsake for a first Mother’s Day.'],
        ],
        reliefTitle: 'Raised, for a more crafted gift',
        reliefText: 'Raised ({relief}), the ink is built up in several layers: you can feel the flowers, frames and names. See our [raised phone case](/coque-en-relief/).',
        deadlineTitle: 'To get it in time',
        deadlineText: 'Mothering Sunday falls on **7 March 2027** in the UK and Ireland. Delivery outside France takes about 5 to 9 working days: order **before {deadline}**.',
        faqTitle: 'Mother’s Day phone case FAQ',
        faq: [
          ['When is Mother’s Day 2027?', 'Mothering Sunday is on 7 March 2027 in the UK and Ireland. In many other countries, Mother’s Day is on 9 May 2027.'],
          ['How much does a custom Mother’s Day case cost?', '{flat} flat and {relief} raised, whatever the number of photos.'],
          ['I don’t know her phone model, what can I do?', 'On iPhone it is in Settings, General, About; on Android, in Settings, About phone. The exact model matters: the case is made for it.'],
          ['My photos are not perfect, is that a problem?', 'A photo from a recent smartphone is enough. If in doubt, the Help tab in the studio lets you send your photos: our workshop prepares the design for you (€6.90, only added if you order).'],
          ['How fast will it arrive?', 'Each case is printed to order and shipped within 1 to 2 working days. Delivery times depend on your country.'],
          ['Can I return it?', 'A custom case is made for one person only: as the law provides, it is not covered by the right of withdrawal. If there is a print defect, we remake it.'],
        ],
        more: 'More ideas: [Polaroid case](/coque-polaroid/) · [name case](/coque-prenom/) · [raised phone case](/coque-en-relief/)',
        home: 'Home',
        parent: 'Custom case',
      },
      de: {
        title: 'Personalisierte Handyhülle zum Muttertag mit Fotos',
        description: 'Muttertagsgeschenk: eine Handyhülle mit Fotos ihrer Kinder, ihren Namen oder einem Blumenmotiv. Einzeln in Frankreich gedruckt, ab {flat}.',
        eyebrow: 'Muttertag · 9. Mai 2027',
        h1: 'Handyhülle zum Muttertag',
        intro: 'Ein Geschenk, das sie jeden Tag in der Hand hat: eine **personalisierte Handyhülle** mit Fotos ihrer Kinder, ihren Namen, einem wichtigen Datum oder einem unserer Blumenmotive. In wenigen Minuten in unserem Studio gestaltet, einzeln in unserem Atelier in Frankreich gedruckt.',
        ctaPrimary: 'Hülle mit unseren Fotos gestalten',
        ctaSecondary: 'Blumenhüllen ansehen',
        price: 'Ab {flat}, {relief} mit Relief · iPhone, Samsung, Xiaomi, Pixel, Honor',
        heroAlt: 'Moroji-Hüllen mit Blumen, Geschenkideen zum Muttertag',
        productsTitle: 'Blumenhüllen, die Mütter lieben',
        productsText: 'Zum Verschenken ohne Gestalten: exklusive Motive, flach oder mit Relief.',
        productsAll: 'Alle Hüllen Blumen & Natur ansehen',
        ideasTitle: 'Hüllen-Ideen für Mama',
        ideas: [
          ['Fotos der Kinder', 'Bis zu 17 Fotos im Polaroid-Stil mit der Vorlage [Polaroid](/coque-polaroid/), oder drei große mit der [Collage](/coque-pele-mele/).'],
          ['Ihre Namen', 'Die Namen der Kinder, Initialen oder „Mama“ in schöner Handschrift: siehe die [Namenshülle](/coque-prenom/).'],
          ['Ein wichtiges Datum', 'Ein Geburtstag, eine Urlaubserinnerung, mit handgeschriebener Bildunterschrift unter jedem Foto.'],
          ['Ein Blumenmotiv', 'Für Blumenliebhaberinnen: Pfingstrosen, Kirschblüten, Rosen, mit Relief noch edler.'],
          ['Von der ganzen Familie', 'Ein Gruppenfoto und ein kleines Wort von jedem: ein gemeinsames Geschenk, das immer ankommt.'],
          ['Für werdende Mütter', 'Ein Ultraschallbild, die Initialen des Babys und ein Datum: eine süße Erinnerung an den ersten Muttertag.'],
        ],
        reliefTitle: 'Mit Relief, für ein edleres Geschenk',
        reliefText: 'Mit Relief ({relief}) wird die Tinte in mehreren Schichten aufgetragen: Blumen, Rahmen und Namen sind fühlbar. Siehe unsere [Handyhülle mit Relief](/coque-en-relief/).',
        deadlineTitle: 'Damit sie rechtzeitig ankommt',
        deadlineText: 'Muttertag ist am **Sonntag, 9. Mai 2027**. Die Lieferung nach Deutschland dauert etwa 5 bis 9 Werktage: Bestelle **bis zum {deadline}**.',
        faqTitle: 'Häufige Fragen zur Handyhülle zum Muttertag',
        faq: [
          ['Wann ist Muttertag 2027?', 'In Deutschland, Österreich und der Schweiz am Sonntag, 9. Mai 2027.'],
          ['Was kostet eine personalisierte Hülle zum Muttertag?', '{flat} flach und {relief} mit Relief, egal wie viele Fotos.'],
          ['Ich kenne ihr Handymodell nicht, was tun?', 'Beim iPhone steht es unter Einstellungen, Allgemein, Info; bei Android unter Einstellungen, Telefoninfo. Das genaue Modell zählt: Die Hülle wird dafür gefertigt.'],
          ['Meine Fotos sind nicht perfekt, ist das schlimm?', 'Ein Foto von einem aktuellen Smartphone reicht. Im Zweifel kannst du deine Fotos über den Hilfe-Tab im Studio schicken: Unser Atelier bereitet das Design für dich vor (6,90 €, nur bei Bestellung berechnet).'],
          ['Wie schnell kommt sie an?', 'Sie wird innerhalb von 1 bis 2 Werktagen gedruckt und verschickt. Nach Deutschland dauert die Lieferung insgesamt etwa 5 bis 9 Werktage.'],
          ['Kann ich sie zurückgeben?', 'Eine personalisierte Hülle wird nur für eine Person gefertigt: Laut Gesetz gilt dafür kein Widerrufsrecht. Bei einem Druckfehler drucken wir sie neu.'],
        ],
        more: 'Weitere Ideen: [Polaroid-Hülle](/coque-polaroid/) · [Namenshülle](/coque-prenom/) · [Handyhülle mit Relief](/coque-en-relief/)',
        home: 'Startseite',
        parent: 'Handyhülle mit Foto',
      },
    },
  },

  'coque-meilleure-amie': {
    slug: 'coque-meilleure-amie',
    parentPath: '/coque-personnalisee/',
    primaryPath: '/personnaliser/?tpl=polaroid',
    secondaryPath: '/product-category/coques-kawaii/',
    hero: { image: '/images/menu-studio-wide.webp', width: 1400, height: 560 },
    categories: ['coques-kawaii', 'coques-romantique'],
    productCount: 8,
    allPath: '/product-category/coques-kawaii/',
    texts: {
      fr: {
        title: 'Coque meilleure amie personnalisée avec vos photos',
        description: 'Cadeau pour sa meilleure amie : une coque avec vos photos, vos prénoms ou une blague entre vous, en coques assorties. Imprimée à l’unité en France, dès {flat}.',
        eyebrow: 'Cadeau d’anniversaire · BFF',
        h1: 'Coque meilleure amie',
        intro: 'Pour un anniversaire, un départ ou juste pour dire merci : une **coque personnalisée** avec vos photos à deux, vos prénoms, une date ou la phrase que vous seules comprenez. Elle la verra cent fois par jour. Et pourquoi pas **deux coques assorties**, une pour chacune ?',
        ctaPrimary: 'Créer notre coque',
        ctaSecondary: 'Voir les coques kawaii',
        price: 'Dès {flat}, {relief} en relief · livraison offerte dès 2 coques',
        heroAlt: 'Coque personnalisée avec photos, stickers et cerises, idée cadeau pour sa meilleure amie',
        productsTitle: 'Des coques à offrir sans rien créer',
        productsText: 'Nos motifs kawaii et romantiques les plus vendus, à plat ou en relief.',
        productsAll: 'Voir toutes les coques Mignon & kawaii',
        ideasTitle: 'Des idées de coques pour sa meilleure amie',
        ideas: [
          ['Votre mur de souvenirs', 'Toutes vos photos ensemble, façon Polaroid, avec une légende sous chacune : voir la [coque Polaroid](/coque-polaroid/).'],
          ['Trois photos qui comptent', 'Votre première photo, votre dernier voyage, votre pire selfie : voir la [coque pêle-mêle](/coque-pele-mele/).'],
          ['Des coques assorties', 'Deux coques qui se répondent, une pour chacune. La livraison est offerte dès 2 coques.'],
          ['Son prénom', 'Son prénom ou vos initiales dans une belle écriture, sur un fond de couleur : voir la [coque prénom](/coque-prenom/).'],
          ['Votre blague à vous', 'Une phrase, un surnom, une date : le texte libre du studio accepte tout, dans la police de votre choix.'],
          ['Son animal', 'Son chat ou son chien en star de la coque : voir la [coque photo chat](/coque-photo-chat/) et la [coque photo chien](/coque-photo-chien/).'],
        ],
        reliefTitle: 'En relief, pour un cadeau qui se remarque',
        reliefText: 'En relief ({relief}), l’encre est déposée en plusieurs couches : vos photos, vos prénoms et les stickers se sentent sous le doigt. Voir notre [coque en relief](/coque-en-relief/).',
        faqTitle: 'Questions fréquentes sur la coque meilleure amie',
        faq: [
          ['Combien coûte une coque personnalisée pour sa meilleure amie ?', '{flat} à plat et {relief} en relief, quel que soit le nombre de photos. La livraison est offerte dès 2 coques, pratique pour des coques assorties.'],
          ['Peut-on faire deux coques assorties pour deux téléphones différents ?', 'Oui : créez la première pour son téléphone et ajoutez-la au panier, puis créez la seconde pour le vôtre. Chaque coque est fabriquée pour le modèle choisi.'],
          ['Je ne connais pas son modèle de téléphone, comment faire ?', 'Sur iPhone, il se trouve dans Réglages, Général, Informations ; sur Android, dans Paramètres, À propos du téléphone. Le modèle exact compte : la coque est fabriquée pour lui.'],
          ['En combien de temps la reçoit-on ?', 'Elle est imprimée et expédiée sous 1 à 2 jours ouvrés, puis livrée par La Poste en 3 jours ouvrés à domicile en France, ou 4 à 7 jours ouvrés au total en point relais.'],
          ['Peut-on la faire livrer directement chez elle ?', 'Oui : indiquez simplement son adresse comme adresse de livraison au moment de la commande.'],
          ['Peut-on la retourner ?', 'Une coque personnalisée est fabriquée pour une seule personne : comme le prévoit la loi, elle ne bénéficie pas du droit de rétractation. En cas de défaut d’impression, nous la refaisons.'],
        ],
        more: 'Autres idées : [coque couple](/coque-couple/) · [coque Polaroid](/coque-polaroid/) · [coque en relief](/coque-en-relief/)',
        home: 'Accueil',
        parent: 'Coque personnalisée',
      },
      en: {
        title: 'Best friend phone case: custom gift with your photos',
        description: 'A gift for your best friend: a phone case with your photos, your names or an inside joke, even matching cases. Printed one at a time in France, from {flat}.',
        eyebrow: 'Birthday gift · BFF',
        h1: 'Best friend phone case',
        intro: 'For a birthday, a farewell or just to say thank you: a **custom phone case** with your photos together, your names, a date or the phrase only the two of you understand. She will see it a hundred times a day. And why not **two matching cases**, one each?',
        ctaPrimary: 'Create our case',
        ctaSecondary: 'See kawaii cases',
        price: 'From {flat}, {relief} raised · free shipping from 2 cases',
        heroAlt: 'Custom case with photos, stickers and cherries, a gift idea for your best friend',
        productsTitle: 'Cases to give without creating anything',
        productsText: 'Our best-selling kawaii and romantic designs, flat or raised.',
        productsAll: 'See all Cute & kawaii cases',
        ideasTitle: 'Case ideas for your best friend',
        ideas: [
          ['Your wall of memories', 'All your photos together, Polaroid-style, with a caption under each: see the [Polaroid case](/coque-polaroid/).'],
          ['Three photos that matter', 'Your first photo, your last trip, your worst selfie: see the [collage case](/coque-pele-mele/).'],
          ['Matching cases', 'Two cases that go together, one each. Shipping is free from 2 cases.'],
          ['Her name', 'Her name or your initials in beautiful lettering on a coloured background: see the [name case](/coque-prenom/).'],
          ['Your inside joke', 'A phrase, a nickname, a date: the studio’s free text takes anything, in the font of your choice.'],
          ['Her pet', 'Her cat or dog as the star of the case: see the [cat photo case](/coque-photo-chat/) and the [dog photo case](/coque-photo-chien/).'],
        ],
        reliefTitle: 'Raised, for a gift that stands out',
        reliefText: 'Raised ({relief}), the ink is built up in several layers: you can feel your photos, names and stickers. See our [raised phone case](/coque-en-relief/).',
        faqTitle: 'Best friend phone case FAQ',
        faq: [
          ['How much does a custom case for my best friend cost?', '{flat} flat and {relief} raised, whatever the number of photos. Shipping is free from 2 cases, handy for matching cases.'],
          ['Can we make matching cases for two different phones?', 'Yes: create the first one for her phone and add it to the cart, then create the second for yours. Each case is made for the model you pick.'],
          ['I don’t know her phone model, what can I do?', 'On iPhone it is in Settings, General, About; on Android, in Settings, About phone. The exact model matters: the case is made for it.'],
          ['How fast will it arrive?', 'Each case is printed to order and shipped within 1 to 2 working days. Delivery times depend on your country.'],
          ['Can it be delivered straight to her?', 'Yes: just enter her address as the delivery address when you order.'],
          ['Can I return it?', 'A custom case is made for one person only: as the law provides, it is not covered by the right of withdrawal. If there is a print defect, we remake it.'],
        ],
        more: 'More ideas: [couple case](/coque-couple/) · [Polaroid case](/coque-polaroid/) · [raised phone case](/coque-en-relief/)',
        home: 'Home',
        parent: 'Custom case',
      },
      de: {
        title: 'Handyhülle beste Freundin: Geschenk mit euren Fotos',
        description: 'Geschenk für die beste Freundin: eine Handyhülle mit euren Fotos, Namen oder einem Insider, auch als Partnerhüllen. In Frankreich gedruckt, ab {flat}.',
        eyebrow: 'Geburtstagsgeschenk · BFF',
        h1: 'Handyhülle für die beste Freundin',
        intro: 'Zum Geburtstag, zum Abschied oder einfach als Dankeschön: eine **personalisierte Handyhülle** mit euren gemeinsamen Fotos, euren Namen, einem Datum oder dem Satz, den nur ihr versteht. Sie sieht sie hundertmal am Tag. Und warum nicht **zwei passende Hüllen**, eine für jede?',
        ctaPrimary: 'Unsere Hülle gestalten',
        ctaSecondary: 'Kawaii-Hüllen ansehen',
        price: 'Ab {flat}, {relief} mit Relief · versandkostenfrei ab 2 Hüllen',
        heroAlt: 'Personalisierte Hülle mit Fotos, Stickern und Kirschen, Geschenkidee für die beste Freundin',
        productsTitle: 'Hüllen zum Verschenken ohne Gestalten',
        productsText: 'Unsere meistverkauften Kawaii- und Romantik-Motive, flach oder mit Relief.',
        productsAll: 'Alle Hüllen Süß & Kawaii ansehen',
        ideasTitle: 'Hüllen-Ideen für die beste Freundin',
        ideas: [
          ['Eure Erinnerungswand', 'All eure Fotos im Polaroid-Stil, mit Bildunterschrift unter jedem: siehe die [Polaroid-Hülle](/coque-polaroid/).'],
          ['Drei Fotos, die zählen', 'Euer erstes Foto, eure letzte Reise, euer schlimmstes Selfie: siehe die [Fotocollage-Hülle](/coque-pele-mele/).'],
          ['Partnerhüllen', 'Zwei Hüllen, die zusammenpassen, eine für jede. Ab 2 Hüllen ist der Versand kostenlos.'],
          ['Ihr Name', 'Ihr Name oder eure Initialen in schöner Schrift auf farbigem Grund: siehe die [Namenshülle](/coque-prenom/).'],
          ['Euer Insider', 'Ein Satz, ein Spitzname, ein Datum: Der freie Text im Studio nimmt alles, in der Schrift deiner Wahl.'],
          ['Ihr Haustier', 'Ihre Katze oder ihr Hund als Star der Hülle: siehe die [Katzenfoto-Hülle](/coque-photo-chat/) und die [Hundefoto-Hülle](/coque-photo-chien/).'],
        ],
        reliefTitle: 'Mit Relief, für ein Geschenk, das auffällt',
        reliefText: 'Mit Relief ({relief}) wird die Tinte in mehreren Schichten aufgetragen: Fotos, Namen und Sticker sind fühlbar. Siehe unsere [Handyhülle mit Relief](/coque-en-relief/).',
        faqTitle: 'Häufige Fragen zur Handyhülle für die beste Freundin',
        faq: [
          ['Was kostet eine personalisierte Hülle für die beste Freundin?', '{flat} flach und {relief} mit Relief, egal wie viele Fotos. Ab 2 Hüllen ist der Versand kostenlos, praktisch für Partnerhüllen.'],
          ['Gehen Partnerhüllen für zwei verschiedene Handys?', 'Ja: Gestalte die erste für ihr Handy und lege sie in den Warenkorb, dann die zweite für deins. Jede Hülle wird für das gewählte Modell gefertigt.'],
          ['Ich kenne ihr Handymodell nicht, was tun?', 'Beim iPhone steht es unter Einstellungen, Allgemein, Info; bei Android unter Einstellungen, Telefoninfo. Das genaue Modell zählt: Die Hülle wird dafür gefertigt.'],
          ['Wie schnell kommt sie an?', 'Sie wird innerhalb von 1 bis 2 Werktagen gedruckt und verschickt. Nach Deutschland dauert die Lieferung insgesamt etwa 5 bis 9 Werktage.'],
          ['Kann sie direkt zu ihr geliefert werden?', 'Ja: Gib bei der Bestellung einfach ihre Adresse als Lieferadresse an.'],
          ['Kann ich sie zurückgeben?', 'Eine personalisierte Hülle wird nur für eine Person gefertigt: Laut Gesetz gilt dafür kein Widerrufsrecht. Bei einem Druckfehler drucken wir sie neu.'],
        ],
        more: 'Weitere Ideen: [Pärchenhülle](/coque-couple/) · [Polaroid-Hülle](/coque-polaroid/) · [Handyhülle mit Relief](/coque-en-relief/)',
        home: 'Startseite',
        parent: 'Handyhülle mit Foto',
      },
    },
  },
};
