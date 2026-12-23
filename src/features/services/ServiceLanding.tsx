import Link from 'next/link';
import { ArrowUpRight, Check, ChevronRight, Minus } from 'lucide-react';
import Navbar from '@/features/landing/nav/Navbar';
import { PROJECT_DETAILS } from '@/constants/projects';
import { serviceGroup, servicePage } from '@/content/service-pages';
import type { ServicePage } from '@/content/service-pages/types';
import { BASE_URL } from '@/lib/seo';

const heading = 'font-display text-3xl leading-tight md:text-5xl';
const primaryButton =
  'inline-block rounded-[16px] bg-[#00FFBC] px-8 py-3 text-lg text-black transition hover:bg-[#00E2A6]';

export default function ServiceLanding({ page }: { page: ServicePage }) {
  const { work } = page;
  const projects = (work?.projects ?? []).flatMap(({ key, summary, highlights }) =>
    PROJECT_DETAILS.filter((project) => project.key === key).map((project) => ({
      ...project,
      summary: summary ?? project.summary[0],
      highlights: highlights ?? project.highlights,
    })),
  );
  const screens = PROJECT_DETAILS.find((project) => project.key === work?.screenshots);
  const group = serviceGroup(page.slug);
  const groupPages = (group?.pages ?? []).filter(({ slug }) => slug !== page.slug);
  const linkRows = [
    { heading: `More in ${group?.name}`, pages: groupPages },
    {
      heading: 'Related services',
      pages: page.related
        .flatMap((slug) => servicePage(slug) ?? [])
        .filter((p) => !groupPages.includes(p)),
    },
  ].filter(({ pages }) => pages.length > 0);
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: page.name, path: `/${page.slug}` },
  ];

  return (
    <>
      {/* The same trail as the one under the menu, in the form search engines read. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: trail.map(({ name, path }, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item: `${BASE_URL}${path}`,
            })),
          }),
        }}
      />
      <div
        className="relative w-full bg-cover bg-center text-black"
        style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
      >
        <div className="relative z-10">
          <Navbar />
        </div>
        <section className="px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {trail.map(({ name, path }, i) => {
                  const current = i === trail.length - 1;
                  return (
                    <li key={path} className="flex items-center gap-2">
                      {i > 0 && <ChevronRight aria-hidden className="h-4 w-4 shrink-0" />}
                      {current ? (
                        <span aria-current="page">{name}</span>
                      ) : (
                        <Link href={path} className="underline underline-offset-4">
                          {name}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
            <h1 className="font-display max-w-4xl text-4xl leading-tight md:text-6xl">
              {page.name}
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed md:text-2xl">{page.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/contact" className={primaryButton}>
                Get a Free Estimation
              </Link>
              <a
                href={work ? '#work' : '#builds'}
                className="text-lg font-medium underline underline-offset-4"
              >
                {work?.linkLabel ?? 'See what we can do'}
              </a>
            </div>
          </div>
        </section>
      </div>

      {work && (
        <section id="work" className="scroll-mt-4 bg-black px-6 py-20 text-white md:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className={heading}>{work.heading}</h2>
            <div className={`mt-12 grid gap-6 ${projects.length > 1 ? 'lg:grid-cols-2' : ''}`}>
              {projects.map((project) => (
                <article
                  key={project.key}
                  className="flex flex-col rounded-2xl border border-white/20 p-6 md:p-8"
                >
                  <p className="text-[#00FFBC]">{project.platforms.join(', ')}</p>
                  <h3 className="mt-2 text-2xl font-bold md:text-3xl">{project.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-white/80">{project.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-[#00FFBC]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-white/70">Built with {project.tech.join(', ')}.</p>
                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8">
                    {project.links.map(({ href, label }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title}: ${label}`}
                        className="inline-flex items-center gap-1 font-medium text-[#00FFBC] underline-offset-4 hover:underline"
                      >
                        {label}
                        <ArrowUpRight aria-hidden className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {work.note && (
              <p className="mt-10 max-w-4xl text-lg leading-relaxed text-white/80">{work.note}</p>
            )}

            {screens?.screenshots && (
              <>
                <h3 className="mt-16 text-xl font-bold">Screens from {screens.title}</h3>
                <div
                  role="group"
                  aria-label={`Screens from ${screens.title}`}
                  tabIndex={0}
                  className="mt-6 flex gap-4 overflow-x-auto pb-3"
                >
                  {screens.screenshots.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt={`${screens.title}, screen ${i + 1}`}
                      loading="lazy"
                      className="h-[380px] w-auto shrink-0 rounded-2xl md:h-[520px]"
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <section id="builds" className="scroll-mt-4 bg-white px-6 py-20 text-black md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>{page.builds.heading}</h2>
          <div
            className={`mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 ${page.builds.items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
          >
            {page.builds.items.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-[#00E2A6] pt-5">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#404040]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EFFFFA] px-6 py-20 text-black md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>{page.fit.heading}</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold">{page.fit.goodHeading}</h3>
              <ul className="mt-5 space-y-4 text-lg leading-relaxed">
                {page.fit.good.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden className="mt-1.5 h-5 w-5 shrink-0 text-[#007A5A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold">{page.fit.otherHeading}</h3>
              <ul className="mt-5 space-y-4 text-lg leading-relaxed">
                {page.fit.other.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Minus aria-hidden className="mt-1.5 h-5 w-5 shrink-0 text-[#404040]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {page.guide && (
        <section className="bg-white px-6 pt-20 text-black md:pt-28">
          <div className="mx-auto max-w-7xl">
            <h2 className={heading}>{page.guide.heading}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#404040]">
              {page.guide.intro}
            </p>
            <dl className="mt-10 divide-y divide-black/15 border-y border-black/15">
              {page.guide.items.map(({ title, text }) => (
                <div key={title} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                  <dt className="text-xl font-bold">{title}</dt>
                  <dd className="text-lg leading-relaxed text-[#404040]">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="bg-white px-6 py-20 text-black md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>How a project runs</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {page.steps.map(({ title, text }, i) => (
              <li key={title}>
                <h3 className="text-xl font-bold">
                  {i + 1}. {title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[#404040]">{text}</p>
              </li>
            ))}
          </ol>

          <h2 className={`${heading} mt-24`}>{page.questions.heading}</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {page.questions.items.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#404040]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {linkRows.length > 0 && (
        <section className="bg-[#EFFFFA] px-6 py-14 text-black">
          <div className="mx-auto max-w-7xl space-y-8">
            {linkRows.map(({ heading, pages }) => (
              <div key={heading} className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
                <h2 className="text-xl font-bold">{heading}</h2>
                {pages.map(({ slug, name }) => (
                  <Link
                    key={slug}
                    href={`/${slug}`}
                    className="text-lg font-medium underline underline-offset-4"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-black px-6 py-20 text-center text-white">
        <h2 className={heading}>{page.closing.heading}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{page.closing.text}</p>
        <Link href="/contact" className={`${primaryButton} mt-8`}>
          Get a Free Estimation
        </Link>
      </section>
    </>
  );
}
