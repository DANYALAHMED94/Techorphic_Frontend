'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PROJECT_DETAILS, type Project } from '@/constants/projects';
import ProjectModal from './ProjectModal';

const isMobileApp = ({ platforms }: Project) =>
  platforms.some((platform) => ['iOS', 'Android', 'Mobile'].includes(platform));
const isWebPlatform = ({ platforms }: Project) => platforms.includes('Web');

const FILTERS = [
  { label: 'All', projects: PROJECT_DETAILS },
  { label: 'Mobile apps', projects: PROJECT_DETAILS.filter(isMobileApp) },
  { label: 'Web platforms', projects: PROJECT_DETAILS.filter(isWebPlatform) },
];

// Two large cards and one row of three
const FIRST_CARDS = 5;

// "Some of our work", the same on the homepage and the Services page.
export default function ProjectsSection() {
  const [filter, setFilter] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const closeProject = useCallback(() => setOpenProject(null), []);
  const gridRef = useRef<HTMLUListElement>(null);

  const { projects } = FILTERS[filter];
  // Only the full list is long enough to shorten.
  const shortened = filter === 0 && !showAll;
  const shown = shortened ? projects.slice(0, FIRST_CARDS) : projects;

  // The "Show all" button is gone after a click, so keyboard focus moves to the first new card.
  useEffect(() => {
    if (!showAll) return;
    gridRef.current?.children[FIRST_CARDS]?.querySelector('button')?.focus({ preventScroll: true });
  }, [showAll]);

  return (
    <section className="bg-black px-6 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="mb-4 font-display text-3xl leading-tight md:text-4xl lg:text-5xl">
            SOME OF OUR WORK
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            Websites and apps we have built for our clients.
          </p>
          <div
            role="group"
            aria-label="Filter projects"
            className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3"
          >
            {FILTERS.map(({ label, projects: { length } }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === filter}
                onClick={() => setFilter(index)}
                className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition-colors sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FFBC] md:px-6 md:text-base ${
                  index === filter
                    ? 'border-[#00FFBC] bg-[#00FFBC] text-black'
                    : 'border-white/25 hover:border-[#00FFBC]'
                }`}
              >
                {label} <span className="font-normal opacity-70">{length}</span>
              </button>
            ))}
          </div>
        </div>

        <ul ref={gridRef} className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-6">
          {shown.map((project, index) => (
            <ProjectCard
              key={project.key}
              project={project}
              large={index < 2}
              // On tablets, with two cards in a row, an odd one out fills the first row.
              className={index === 0 && shown.length % 2 === 1 ? 'md:col-span-2' : ''}
              onOpen={() => setOpenProject(index)}
            />
          ))}
        </ul>

        {shortened && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[16px] border border-white/40 px-8 py-3 text-lg transition-colors hover:border-[#00FFBC] hover:text-[#00FFBC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FFBC]"
            >
              Show all {projects.length} projects
              <ChevronDown aria-hidden className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        projects={projects}
        index={openProject}
        onClose={closeProject}
        onNavigate={setOpenProject}
      />
    </section>
  );
}

function ProjectCard({
  project,
  large,
  className,
  onOpen,
}: {
  project: Project;
  large: boolean;
  className: string;
  onOpen: () => void;
}) {
  const { title, category, image, alt, blurb, links } = project;
  const [link] = links;

  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`group relative flex flex-col ${large ? 'lg:col-span-3' : 'lg:col-span-2'} ${className}`}
    >
      <div className="overflow-hidden rounded-2xl border border-white/15 transition-colors duration-300 group-hover:border-[#00FFBC]">
        <Image
          src={image}
          alt={alt}
          width={1600}
          height={1000}
          sizes={`(min-width: 1280px) ${large ? 630 : 410}px, (min-width: 1024px) ${large ? 50 : 33}vw, 100vw`}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#00FFBC]">
        {category}
      </p>
      <h3 className={`mt-1 font-bold ${large ? 'text-2xl md:text-3xl' : 'text-2xl'}`}>{title}</h3>
      <p className="mt-2 leading-relaxed text-white/80">{blurb}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-4">
        {/* The button covers the whole card, so a click anywhere opens the details. */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View project: ${title}`}
          className="cursor-pointer rounded-full bg-[#00FFBC] px-5 py-2 text-sm font-semibold text-black outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#00FFBC]"
        >
          View project
        </button>
        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}: ${link.label} (opens in a new tab)`}
            className="relative z-10 inline-flex items-center gap-1 py-2 text-sm font-semibold underline-offset-4 hover:text-[#00FFBC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FFBC]"
          >
            {link.label}
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </a>
        )}
      </div>
    </motion.li>
  );
}
