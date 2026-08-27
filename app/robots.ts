import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://planes-seguridad-salud-ulises.ulisesguerra.chatgpt.site/sitemap.xml',
  };
}
