import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatDate, type PostSummary } from '@/lib/blogs';

export function PostMeta({ post }: { post: PostSummary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {post.category && <span className="font-bold">{post.category}</span>}
      <time dateTime={post.date.slice(0, 10)}>{formatDate(post.date)}</time>
      {post.readMinutes && <span>{post.readMinutes} min read</span>}
    </p>
  );
}

// `featured` is the wide card at the top of the blog page. Its picture is beside the text on
// large screens.
export default function PostCard({
  post,
  featured = false,
}: {
  post: PostSummary;
  featured?: boolean;
}) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-black transition-shadow duration-300 focus-within:shadow-xl hover:shadow-xl ${featured ? 'lg:grid lg:grid-cols-[1.2fr_1fr]' : ''}`}
    >
      <div className="relative aspect-video overflow-hidden bg-[#04140f]">
        {post.image && (
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority={featured}
            sizes={
              featured
                ? '(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 100vw'
                : '(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw'
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}
      </div>
      <div
        className={`flex flex-1 flex-col p-6 md:p-8 ${featured ? 'lg:justify-center lg:p-10' : ''}`}
      >
        <PostMeta post={post} />
        <h2
          className={`mt-3 leading-tight font-bold text-balance ${featured ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}
        >
          {/* The link covers the whole card. */}
          <Link href={`/blogs/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-[#404040]">{post.excerpt}</p>
        <span
          aria-hidden
          className={`inline-flex items-center gap-2 pt-6 font-bold text-[#007A5A] ${featured ? '' : 'mt-auto'}`}
        >
          Read the article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
