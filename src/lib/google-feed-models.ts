// Flux Google Merchant « une coque par modèle » : chaque design, en plus de
// sa fiche générique (catalogue-google.tsv), existe en « Coque X pour
// iPhone 15 », avec la photo de la coque sur CE téléphone et un lien qui
// ouvre la fiche avec ce modèle déjà choisi (?modele=, voir BaseLayout).
// Sert aux annonces Shopping et aux fiches gratuites sur les recherches
// « coque <modèle> <style> ».
//
// Flux séparé (catalogue-google-modeles.tsv, -de.tsv) : le flux principal,
// déjà validé dans Merchant Center, ne bouge pas.
//
// Modèles retenus : les plus recherchés (FOOTER_MODELS) qui ont des photos
// de l'atelier. Sans photo, ni image propre ni présélection du modèle : ces
// modèles passent par les annonces du Réseau de recherche vers leur page.
import { getCollection } from 'astro:content';
import siteConfig from '../../site.config.mjs';
import { parseEntrySlug } from './i18n';
import { FOOTER_MODELS, modelPhoto } from './models';

export const FEED_MODELS = FOOTER_MODELS.filter((m) => !m.noPhotos);

export type ModelItem = {
  /** « <design>--<modèle> » : distinct de l'id de la fiche générique. */
  id: string;
  slug: string;
  modelId: string;
  /** Photo de la coque sur le modèle (WebP transparent, dans public/). */
  photo: string;
};

/** Toutes les paires design × modèle qui ont une photo de l'atelier. */
export async function modelItems(): Promise<ModelItem[]> {
  const products = (await getCollection('products'))
    .filter((p) => parseEntrySlug(p.slug).lang === 'fr')
    .sort((a, b) => a.slug.localeCompare(b.slug));
  const out: ModelItem[] = [];
  for (const p of products) {
    for (const m of FEED_MODELS) {
      const photo = modelPhoto(p.slug, m.id);
      if (photo) out.push({ id: `${p.slug}--${m.id}`, slug: p.slug, modelId: m.id, photo });
    }
  }
  return out;
}

export const feedImageUrl = (id: string) => `${siteConfig.url}/catalogue-modeles/${id}.jpg`;
