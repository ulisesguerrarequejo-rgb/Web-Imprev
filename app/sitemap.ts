import type { MetadataRoute } from 'next';

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://web-imprev.ulises-guerra-requejo.workers.dev').replace(/\/+$/, '');

const routeUrl = (path: string) => (baseUrl ? `${baseUrl}${path}` : path);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: routeUrl('/'), lastModified: new Date('2026-08-27'), changeFrequency: 'monthly', priority: 1 },
    { url: routeUrl('/privacidad'), lastModified: new Date('2026-08-27'), changeFrequency: 'yearly', priority: 0.2 },
    { url: routeUrl('/cookies'), lastModified: new Date('2026-08-27'), changeFrequency: 'yearly', priority: 0.2 },
  ];
}
