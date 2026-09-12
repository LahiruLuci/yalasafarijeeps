import type { MetadataRoute } from 'next';

const baseUrl = 'https://www.yalasafarijeeps.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/booking`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/safari`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/safari/morning`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/safari/evening`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/safari/tailor-made`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/stay`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/stay/uga-chena-huts-yala`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/stay/cinnamon-wild-yala`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/stay/jetwing-yala`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/stay/leopard-trails-yala`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/tours`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date('2026-09-09'),
    },

    {
      url: `${baseUrl}/terms`,
      lastModified: new Date('2026-09-09'),
    },
  ];
}