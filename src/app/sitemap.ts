import type { MetadataRoute } from 'next';
import { fetchBlogs } from '@/lib/api';
import { SERVICE_PAGES } from '@/constants/servicePages';
import { BASE_URL } from '@/lib/seo';

// Picks up newly published posts without a redeploy.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const response = (await fetchBlogs()) as { data?: { slug?: string; updatedAt?: string }[] };
  const blogs = response?.data ?? [];

  return [
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/services` },
    ...[...new Set(Object.values(SERVICE_PAGES))].map((path) => ({ url: `${BASE_URL}${path}` })),
    { url: `${BASE_URL}/blogs` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/privacy` },
    ...blogs
      .filter((blog) => blog.slug)
      .map((blog) => ({
        url: `${BASE_URL}/blogs/${blog.slug}`,
        lastModified: blog.updatedAt,
      })),
  ];
}
