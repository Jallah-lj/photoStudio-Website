import { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { SERVICES } from '@/data/services';
import { JOURNAL_POSTS } from '@/data/journal';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://homieimagestudio.com';

  const staticRoutes = [
    '',
    '/portfolio',
    '/services',
    '/shop',
    '/wall-visualizer',
    '/craft',
    '/portal',
    '/gift-cards',
    '/reviews',
    '/book',
    '/about',
    '/journal',
    '/contact',
    '/wishlist',
    '/privacy',
    '/terms',
    '/shipping',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${baseUrl}/shop/${product.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const journalRoutes = JOURNAL_POSTS.map((post) => ({
    url: `${baseUrl}/journal/${post.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...serviceRoutes, ...journalRoutes];
}
