import type { MetadataRoute } from 'next';
import { springs } from '@/data/springs';
import { getStateAbbreviations } from '@/data/states';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://soakplanet.com';
  const now = new Date('2026-03-13');

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/springs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const springPages: MetadataRoute.Sitemap = springs.map((s) => ({
    url: `${baseUrl}/springs/${s.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const statePages: MetadataRoute.Sitemap = getStateAbbreviations().map((state) => ({
    url: `${baseUrl}/states/${state}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...springPages, ...statePages];
}
