import { pieces } from '../donnees/pieces.js';

export function GET({ site }) {
  const chemins = ['/', '/ateliers', '/showroom', '/vos-creations', '/contact', '/mentions-legales', '/confidentialite']
    .concat(pieces.map((p) => `/showroom/${p.adresse}`));
  const urls = chemins.map((c) => `<url><loc>${new URL(c, site).href}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
