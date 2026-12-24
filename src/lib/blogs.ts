import { BLOG_EXTRAS } from '@/constants/blogExtras';
import { BLOG_POSTS } from '@/content/blog-posts';
import { fetchBlogs } from '@/lib/api';

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updated?: string;
  category?: string;
  image?: string;
  imageAlt: string;
  readMinutes?: number;
}

export interface StrapiBlog {
  slug?: string;
  title: string;
  excerpt?: string;
  date?: string;
  publishedAt: string;
  updatedAt?: string;
  thumbnail?: { url?: string };
}

export function strapiSummary(blog: StrapiBlog & { slug: string }): PostSummary {
  const extras = BLOG_EXTRAS[blog.slug];
  const url = blog.thumbnail?.url;
  const thumbnail = url?.startsWith('/') ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}` : url;
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt ?? '',
    date: blog.date || blog.publishedAt,
    updated: blog.updatedAt,
    category: extras?.category,
    image: extras?.image ?? thumbnail,
    imageAlt: extras?.imageAlt ?? '',
  };
}

// Every post, newest first: the ones in content/blog-posts and the ones in Strapi. If both have
// the same slug, the one in the code is used. When Strapi can't be reached, only its posts are
// missing.
export async function allPosts(): Promise<PostSummary[]> {
  const response = (await fetchBlogs()) as { data?: StrapiBlog[] };
  const fromCode = BLOG_POSTS.map(({ description, ...post }) => ({
    ...post,
    excerpt: description,
  }));
  const fromStrapi = (response?.data ?? [])
    .filter((blog): blog is StrapiBlog & { slug: string } => Boolean(blog.slug))
    .filter(({ slug }) => !BLOG_POSTS.some((post) => post.slug === slug))
    .map(strapiSummary);
  return [...fromCode, ...fromStrapi].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
