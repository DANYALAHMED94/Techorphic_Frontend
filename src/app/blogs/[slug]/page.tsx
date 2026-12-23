import React from 'react';
import Navbar from '@/features/landing/nav/Navbar';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchBlogBySlug, fetchBlogs } from '@/lib/api';
import { pageMetadata } from '@/lib/seo';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Posts are built ahead of time and refreshed every 60 seconds. New posts are built on
// their first visit.
export const revalidate = 60;

export async function generateStaticParams() {
  const response = (await fetchBlogs()) as { data?: { slug?: string }[] };
  const blogs = response?.data ?? [];
  return blogs.filter((blog) => blog.slug).map((blog) => ({ slug: blog.slug as string }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);
  if (!blog) notFound();

  const imageUrl: string | undefined = blog.thumbnail?.url;
  return pageMetadata({
    title: blog.title,
    description: blog.excerpt || `${blog.title}, from the Techorphic blog.`,
    path: `/blogs/${slug}`,
    image: imageUrl?.startsWith('http') ? imageUrl : undefined,
    publishedTime: blog.date || blog.publishedAt,
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const selectedBlog = await fetchBlogBySlug(slug);
  if (!selectedBlog) notFound();

  // ✅ Thumbnail handling
  let thumbnailUrl = null;
  if (selectedBlog.thumbnail?.url) {
    const url = selectedBlog.thumbnail.url;
    thumbnailUrl = url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
  }

  // ✅ Date formatting
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div
      className="min-h-[100vh] w-full bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <div className="relative z-10">
        <Navbar />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-2 sm:py-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-[400] mt-10 font-overcame text-black mb-4 leading-tight">
            {selectedBlog.title}
          </h1>
        </div>

        <div>
          {thumbnailUrl && (
            <Image
              alt={selectedBlog.title || 'Blog image'}
              src={thumbnailUrl}
              width={1000}
              height={400}
              className="w-full rounded-2xl h-[40vh] sm:h-[80vh] object-cover"
            />
          )}

          <p className="text-gray-500 mt-1 text-sm text-right">
            {formatDate(selectedBlog.date) || formatDate(selectedBlog.publishedAt)}
          </p>

          <h2 className="text-2xl font-semibold text-gray-800">{selectedBlog.title}</h2>
          <p className="text-gray-600 mt-2 text-xl max-w-6xl">{selectedBlog.excerpt}</p>

          {/* ✅ Render Strapi Rich Text properly */}
          <div className="prose lg:prose-lg mt-6 text-gray-700">
            {selectedBlog.content && <BlocksRenderer content={selectedBlog.content} />}
          </div>
        </div>
      </div>
    </div>
  );
}
