import { MetadataRoute } from 'next';
import { SITE_DOMAIN, FALLBACK_SERVICES, FALLBACK_ARTICLES } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: SITE_DOMAIN, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${SITE_DOMAIN}/ve-chung-toi`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${SITE_DOMAIN}/dich-vu`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${SITE_DOMAIN}/tin-tuc`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${SITE_DOMAIN}/lien-he`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
  ];

  const servicePages = FALLBACK_SERVICES.map((service) => ({
    url: `${SITE_DOMAIN}/dich-vu/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const newsPages = FALLBACK_ARTICLES.map((article) => ({
    url: `${SITE_DOMAIN}/tin-tuc/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...newsPages];
}
