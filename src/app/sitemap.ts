import type { MetadataRoute } from 'next';
import { SERVICE_PAGES } from '@/constants/servicePages';
import { virginia } from '@/content/service-pages/virginia';
import { allPosts } from '@/lib/blogs';
import { BASE_URL } from '@/lib/seo';

// Picks up newly published posts without a redeploy.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await allPosts();

  return [
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/services` },
    ...[...new Set(Object.values(SERVICE_PAGES))].map((path) => ({ url: `${BASE_URL}${path}` })),
    { url: `${BASE_URL}/${virginia.slug}` },
    { url: `${BASE_URL}/blogs` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/privacy` },
    ...posts.map(({ slug, date, updated }) => ({
      url: `${BASE_URL}/blogs/${slug}`,
      lastModified: updated ?? date,
    })),
  ];
}
