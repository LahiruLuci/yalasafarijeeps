import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blogData';

const baseUrl = 'https://www.yalasafari.online';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Blog index + every article (generated from lib/blogData so new
    // posts are included automatically).
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date('2026-09-09'),
    },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}${post.slug}`,
      lastModified: new Date('2026-09-09'),
    })),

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
      url: `${baseUrl}/yala-safari-from-mirissa`,
      lastModified: new Date('2026-12-16'),
    },

    {
      url: `${baseUrl}/yala-safari-from-galle`,
      lastModified: new Date('2026-12-16'),
    },

    {
      url: `${baseUrl}/yala-vs-udawalawe`,
      lastModified: new Date('2026-12-16'),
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