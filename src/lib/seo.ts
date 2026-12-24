import type { Metadata } from 'next';

export const BASE_URL = 'https://www.techorphic.com';

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedTime?: string;
}

// Title, description, canonical address and share tags for one page.
// Relative paths are resolved against `metadataBase` in app/(site)/layout.tsx.
export function pageMetadata({
  title,
  description,
  path,
  image = '/og-image.jpg',
  publishedTime,
}: PageSeo): Metadata {
  const shared = { siteName: 'Techorphic', locale: 'en_US', url: path, title, description };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: 'article', publishedTime, images: [image] }
      : { ...shared, type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
