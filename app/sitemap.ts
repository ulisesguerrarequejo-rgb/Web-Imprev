import type { MetadataRoute } from 'next';

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.implementandoprevencion.es').replace(/\/+$/, '');

const routeUrl = (path: string) => (baseUrl ? `${baseUrl}${path}` : path);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: routeUrl('/'), lastModified: new Date('2026-12-15'), changeFrequency: 'monthly', priority: 1 },
    { url: routeUrl('/pss-y-documento-de-gestion-preventiva/'), lastModified: new Date('2026-12-15'), changeFrequency: 'monthly', priority: 0.9 },
    { url: routeUrl('/guias/pss-o-documento-de-gestion-preventiva/'), lastModified: new Date('2026-12-15'), changeFrequency: 'monthly', priority: 0.8 },
    { url: routeUrl('/privacidad'), lastModified: new Date('2026-08-27'), changeFrequency: 'yearly', priority: 0.2 },
    { url: routeUrl('/cookies'), lastModified: new Date('2026-08-27'), changeFrequency: 'yearly', priority: 0.2 },
  ];
}
