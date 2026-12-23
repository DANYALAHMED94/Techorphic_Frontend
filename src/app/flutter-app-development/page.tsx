import Link from 'next/link';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import Navbar from '@/features/landing/nav/Navbar';
import { PROJECT_DETAILS } from '@/constants/projects';
import {
  FLUTTER_BUILDS,
  FLUTTER_DOES_NOT_FIT,
  FLUTTER_FITS,
  FLUTTER_QUESTIONS,
  FLUTTER_STEPS,
} from '@/content/flutter';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Flutter App Development',
  description:
    'iOS and Android apps from one Flutter codebase, with the backend and admin panel behind them. See Flutter apps Techorphic has built and get an estimate.',
  path: '/flutter-app-development',
});

// The Owensboro App first: it is on both app stores and has a client review below.
const PROJECTS = ['owensboro', 'indie'].flatMap((key) =>
  PROJECT_DETAILS.filter((project) => project.key === key),
);
const SCREENS = PROJECTS[0]?.screenshots ?? [];

const heading = 'font-display text-3xl leading-tight md:text-5xl';
const primaryButton =
  'inline-block rounded-[16px] bg-[#00FFBC] px-8 py-3 text-lg text-black transition hover:bg-[#00E2A6]';

export default function FlutterPage() {
  return (
    <>
      <div
        className="relative w-full bg-cover bg-center text-black"
        style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
      >
        <div className="relative z-10">
          <Navbar />
        </div>
        <section className="px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mx-auto max-w-7xl">
            <h1 className="font-display max-w-4xl text-4xl leading-tight md:text-6xl">
              Flutter App Development
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed md:text-2xl">
              We design and build iOS and Android apps from one Flutter codebase, along with the
              backend and admin panel that keep them running.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/contact" className={primaryButton}>
                Get a Free Estimation
              </Link>
              <a href="#apps" className="text-lg font-medium underline underline-offset-4">
                See apps we have built
              </a>
            </div>
          </div>
        </section>
      </div>

      <section id="apps" className="scroll-mt-4 bg-black px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>Flutter apps we have built</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.key}
                className="flex flex-col rounded-2xl border border-white/20 p-6 md:p-8"
              >
                <p className="text-[#00FFBC]">{project.platforms.join(', ')}</p>
                <h3 className="mt-2 text-2xl font-bold md:text-3xl">{project.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-white/80">{project.summary[0]}</p>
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

          <h3 className="mt-16 text-xl font-bold">Screens from The Owensboro App</h3>
          <div
            role="group"
            aria-label="Screens from The Owensboro App"
            tabIndex={0}
            className="mt-6 flex gap-4 overflow-x-auto pb-3"
          >
            {SCREENS.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt={`The Owensboro App, screen ${i + 1}`}
                loading="lazy"
                className="h-[380px] w-auto shrink-0 rounded-2xl md:h-[520px]"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-black md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>What we build with Flutter</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {FLUTTER_BUILDS.map(({ title, text }) => (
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
          <h2 className={heading}>Is Flutter right for your app?</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold">It is a good fit when</h3>
              <ul className="mt-5 space-y-4 text-lg leading-relaxed">
                {FLUTTER_FITS.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden className="mt-1.5 h-5 w-5 shrink-0 text-[#007A5A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold">Something else may suit you better when</h3>
              <ul className="mt-5 space-y-4 text-lg leading-relaxed">
                {FLUTTER_DOES_NOT_FIT.map((item) => (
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

      <section className="bg-white px-6 py-20 text-black md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>How a project runs</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {FLUTTER_STEPS.map(({ title, text }, i) => (
              <li key={title}>
                <h3 className="text-xl font-bold">
                  {i + 1}. {title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[#404040]">{text}</p>
              </li>
            ))}
          </ol>

          <h2 className={`${heading} mt-24`}>Questions about Flutter apps</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {FLUTTER_QUESTIONS.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-[#404040]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black px-6 py-20 text-center text-white">
        <h2 className={heading}>Have an app in mind?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
          Tell us what it should do and when you want to launch. We will reply with questions and an
          estimate.
        </p>
        <Link href="/contact" className={`${primaryButton} mt-8`}>
          Get a Free Estimation
        </Link>
      </section>
    </>
  );
}
