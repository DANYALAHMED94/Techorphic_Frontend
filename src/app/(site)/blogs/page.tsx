import Link from 'next/link';
import Breadcrumbs from '@/components/custom/Breadcrumbs';
import PostCard from '@/features/blog/PostCard';
import Navbar from '@/features/landing/nav/Navbar';
import { allPosts } from '@/lib/blogs';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'AI and Software Development Blog',
  description:
    'Plain-English guides to AI agents, chatbots, React and building software: what things cost, how they work and when to choose something simpler.',
  path: '/blogs',
});

// Picks up posts published in Strapi within a minute.
export const revalidate = 60;

export default async function BlogList() {
  const [latest, ...others] = await allPosts();

  return (
    <>
      <div className="bg-[radial-gradient(circle_at_80%_45%,#0f7a5c,#0b4a39_30%,#04140f_65%,#000)] text-white">
        <Navbar dark />
        <header className="px-6 pt-8 pb-40 md:pt-12 md:pb-52">
          <div className="mx-auto max-w-7xl">
            <Breadcrumbs
              trail={[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blogs' },
              ]}
            />
            <h1 className="font-display max-w-4xl text-[34px] leading-[1.2] md:text-[50px]">
              AI and Software Development Blog
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed md:text-2xl md:leading-relaxed">
              Guides for people who are planning, buying or building software. What things cost, how
              they work and when something simpler will do.
            </p>
          </div>
        </header>
      </div>

      <div className="flow-root bg-[#EFFFFA] px-6 pb-20 md:pb-28">
        {/* The newest post overlaps the dark section above. */}
        <div className="mx-auto max-w-7xl">
          <div className="relative -mt-28 md:-mt-36">
            <PostCard post={latest} featured />
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {others.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>

      <section className="bg-white px-6 py-16 text-center text-black md:py-24">
        <h2 className="font-display text-3xl leading-tight md:text-4xl">Have a project in mind?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed md:text-xl">
          Tell us what you want to build or fix. We will tell you what we would do and what it would
          take.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-[16px] bg-black px-8 py-3 text-lg text-white transition hover:bg-gray-800"
        >
          Get a Free Estimation
        </Link>
      </section>
    </>
  );
}
