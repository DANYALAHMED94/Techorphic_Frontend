import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/custom/Breadcrumbs';
import { BLOG_EXTRAS } from '@/constants/blogExtras';
import { BLOG_POSTS, codePost } from '@/content/blog-posts';
import { servicePage } from '@/content/service-pages';
import PostCard, { PostMeta } from '@/features/blog/PostCard';
import StrapiBody from '@/features/blog/StrapiBody';
import Navbar from '@/features/landing/nav/Navbar';
import { fetchBlogBySlug } from '@/lib/api';
import { allPosts, strapiSummary, type PostSummary } from '@/lib/blogs';
import { BASE_URL, pageMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Posts from Strapi are built on their first visit and refreshed every 60 seconds. They are not
// built during a deployment, because one Strapi error on a post would then stop the whole site
// from updating. Posts kept in the code don't need Strapi, so those are.
export const revalidate = 60;

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

async function loadPost(slug: string) {
  const post = codePost(slug);
  if (post) {
    const summary: PostSummary = { ...post, excerpt: post.description };
    return { summary, post, content: null, service: servicePage(post.service) };
  }
  const blog = await fetchBlogBySlug(slug);
  if (!blog) notFound();
  return {
    summary: strapiSummary(blog),
    post: null,
    content: blog.content,
    service: servicePage(BLOG_EXTRAS[slug]?.service ?? ''),
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { summary } = await loadPost((await params).slug);
  return pageMetadata({
    title: summary.title,
    description: summary.excerpt || `${summary.title}, from the Techorphic blog.`,
    path: `/blogs/${summary.slug}`,
    image: summary.image,
    publishedTime: summary.date,
  });
}

export default async function Page({ params }: PageProps) {
  const { summary, post, content, service } = await loadPost((await params).slug);
  const path = `/blogs/${summary.slug}`;

  const others = (await allPosts()).filter(({ slug }) => slug !== summary.slug);
  const related = [
    ...others.filter(({ category }) => category === summary.category),
    ...others.filter(({ category }) => category !== summary.category),
  ].slice(0, 2);

  const contents = (
    <ol className="mt-4 space-y-3">
      {post?.sections.map(({ id, heading }) => (
        <li key={id}>
          <a href={`#${id}`} className="underline-offset-4 hover:underline">
            {heading}
          </a>
        </li>
      ))}
    </ol>
  );

  const organization = { '@type': 'Organization', name: 'Techorphic', url: BASE_URL };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: summary.title,
            description: summary.excerpt,
            image: summary.image && new URL(summary.image, BASE_URL).href,
            datePublished: summary.date,
            dateModified: summary.updated ?? summary.date,
            mainEntityOfPage: `${BASE_URL}${path}`,
            author: organization,
            publisher: organization,
          }).replace(/</g, '\\u003c'),
        }}
      />
      <div className="bg-[radial-gradient(circle_at_80%_45%,#0f7a5c,#0b4a39_30%,#04140f_65%,#000)] text-white">
        <Navbar dark />
        <header className="px-6 pt-8 pb-14 md:pt-12 md:pb-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div className="min-w-0">
              <Breadcrumbs
                trail={[
                  { name: 'Home', path: '/' },
                  { name: 'Blog', path: '/blogs' },
                  { name: summary.title, path },
                ]}
              />
              <h1 className="font-display text-[30px] leading-[1.25] text-balance md:text-[42px]">
                {summary.title}
              </h1>
              <div className="mt-6 text-white/80">
                <PostMeta post={summary} />
              </div>
            </div>
            {summary.image && (
              <Image
                src={summary.image}
                alt={summary.imageAlt}
                width={1600}
                height={900}
                priority
                sizes="(min-width: 1280px) 590px, (min-width: 1024px) 48vw, 100vw"
                className="aspect-video w-full rounded-2xl border border-white/20 object-cover"
              />
            )}
          </div>
        </header>
      </div>

      <div className="bg-white px-6 py-14 text-black md:py-20">
        <div
          className={`mx-auto max-w-7xl ${post ? 'lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16' : ''}`}
        >
          {post && (
            <>
              {/* Folded on phones, so the article starts near the top. */}
              <details className="mb-10 rounded-2xl bg-[#EFFFFA] p-6 lg:hidden">
                <summary className="cursor-pointer font-bold">In this article</summary>
                {contents}
              </details>
              <nav
                aria-label="In this article"
                className="hidden rounded-2xl bg-[#EFFFFA] p-6 lg:sticky lg:top-8 lg:block lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto"
              >
                <p className="font-bold">In this article</p>
                {contents}
              </nav>
            </>
          )}

          <div className={`max-w-[46rem] ${post ? '' : 'mx-auto'}`}>
            <article className="article-body">
              {post ? (
                <>
                  {post.intro}
                  {post.sections.map(({ id, heading, body }) => (
                    <section key={id} id={id}>
                      <h2>{heading}</h2>
                      {body}
                    </section>
                  ))}
                </>
              ) : (
                <>
                  <p>{summary.excerpt}</p>
                  {content && <StrapiBody content={content} />}
                </>
              )}
            </article>

            {service && (
              <aside className="mt-14 rounded-2xl bg-black p-6 text-white md:p-10">
                <h2 className="text-2xl font-bold md:text-3xl">
                  Need help with this on your own project?
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/80">
                  See our{' '}
                  <Link
                    href={`/${service.slug}`}
                    className="font-medium text-white underline underline-offset-4"
                  >
                    {service.name}
                  </Link>{' '}
                  service, or tell us what you have in mind.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-block rounded-[16px] bg-[#00FFBC] px-8 py-3 text-lg text-black transition hover:bg-[#00E2A6]"
                >
                  Get a Free Estimation
                </Link>
              </aside>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-[#EFFFFA] px-6 py-16 text-black md:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-3xl leading-tight md:text-4xl">Read next</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
