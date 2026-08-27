import type { MetadataRoute } from 'next';

const baseUrl = 'https://planes-seguridad-salud-ulises.ulisesguerra.chatgpt.site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified: new Date('2026-08-27'), changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/privacidad`, lastModified: new Date('2026-08-27'), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${baseUrl}/cookies`, lastModified: new Date('2026-08-27'), changeFrequency: 'yearly', priority: 0.2 },
  ];
}
