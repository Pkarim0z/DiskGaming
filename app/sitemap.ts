import type { MetadataRoute } from 'next';
import { games } from '../data/games';
import { products } from '../data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/$/, '');
  const staticRoutes = ['', '/games', '/shop', '/hard-drives', '/accessories', '/contact'];
  const now = new Date();
  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: now })),
    ...games.map((game) => ({ url: `${siteUrl}/games/${game.slug}`, lastModified: now })),
    ...products.map((product) => ({ url: `${siteUrl}/products/${product.slug}`, lastModified: now })),
  ];
}
