// Images du flux Google « une coque par modèle » (catalogue-google-modeles.tsv) :
// la photo de la coque sur le téléphone (WebP à fond transparent) posée sur
// un fond blanc, en JPEG carré 800×800 (Google Shopping : fond uni et clair,
// au moins 800 px recommandés).
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { modelItems } from '../../lib/google-feed-models';

export async function getStaticPaths() {
  return (await modelItems()).map((it) => ({ params: { id: it.id }, props: { source: it.photo } }));
}

export const GET: APIRoute = async ({ props }) => {
  const jpg = await sharp(`public${(props as { source: string }).source}`)
    .resize(760, 760, { fit: 'contain', background: '#ffffff' })
    .extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();
  return new Response(jpg, { headers: { 'Content-Type': 'image/jpeg' } });
};
