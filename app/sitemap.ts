import type { MetadataRoute } from 'next';
import { BLOG_POSTS, CITIES, SERVICES, SITE_CONFIG } from '@/lib/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', '/about', '/services', '/areas', '/inspiration', '/blog', '/faq', '/contact', '/privacy'];
  const pagePaths = [
    ...staticPaths,
    ...SERVICES.map(({ slug }) => `/services/${slug}`),
    ...CITIES.map(({ slug }) => `/areas/${slug}`),
  ];

  return [
    ...pagePaths.map((path) => ({ url: `${SITE_CONFIG.siteUrl}${path}` })),
    ...BLOG_POSTS.map(({ slug, datePublished }) => ({
      url: `${SITE_CONFIG.siteUrl}/blog/${slug}`,
      lastModified: datePublished,
    })),
  ];
}
