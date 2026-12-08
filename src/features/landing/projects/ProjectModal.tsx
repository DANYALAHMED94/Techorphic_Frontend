'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Globe,
  Smartphone,
  X,
} from 'lucide-react';
import type { ProjectLinkKind } from '@/constants/projects';
import type { Project } from './types';

const LINK_ICONS: Record<ProjectLinkKind, typeof Globe> = {
  website: Globe,
  appstore: Smartphone,
  playstore: Smartphone,
  pdf: FileText,
};

interface ProjectModalProps {
  projects: Project[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ProjectModal({ projects, index, onClose, onNavigate }: ProjectModalProps) {
  // true in the browser, false during server render (portals need document.body)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isOpen = index !== null && !!projects[index];
  const project = isOpen ? projects[index] : null;

  // Lock page scroll, focus the dialog and restore focus when it closes.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  // Esc closes; arrow keys move between projects.
  useEffect(() => {
    if (!isOpen || index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % projects.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + projects.length) % projects.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, index, projects.length, onClose, onNavigate]);

  // Start each project at the top of the panel.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [index]);

  if (!mounted) return null;

  const hasWriteUp = !!project && (project.summary.length > 0 || project.highlights.length > 0);

  return createPortal(
    <AnimatePresence>
      {project && index !== null && (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center md:p-6"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl md:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close (zero-height sticky bar so it stays visible while scrolling without taking space) */}
            <div className="sticky top-0 z-20 h-0">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-md backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cover */}
            <ProjectCover project={project} />

            <div className="px-6 pb-8 pt-6 md:px-10 md:pb-10">
              {/* Meta */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#00FFBC]">
                  {project.category}
                </span>
                {project.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              <h2 id="project-modal-title" className="text-3xl font-bold text-gray-900 md:text-4xl">
                {project.title}
              </h2>
              {project.tagline && <p className="mt-2 text-lg text-gray-500">{project.tagline}</p>}

              {hasWriteUp ? (
                <>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-700 md:text-lg">
                    {project.summary.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  {(project.highlights.length > 0 || project.tech.length > 0) && (
                    <div className="mt-8 grid gap-8 md:grid-cols-5">
                      {project.highlights.length > 0 && (
                        <div
                          className={project.tech.length > 0 ? 'md:col-span-3' : 'md:col-span-5'}
                        >
                          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-400">
                            What we delivered
                          </h3>
                          <ul className="space-y-3">
                            {project.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-3 text-gray-800">
                                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#00FFBC]">
                                  <Check className="h-3 w-3 text-black" strokeWidth={3} />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.tech.length > 0 && (
                        <div
                          className={
                            project.highlights.length > 0 ? 'md:col-span-2' : 'md:col-span-5'
                          }
                        >
                          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-400">
                            Tech stack
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-800"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <p className="mt-6 text-base leading-relaxed text-gray-600 md:text-lg">
                  A full write-up of this project is available on request. Get in touch and
                  we&apos;ll walk you through what we built.
                </p>
              )}

              {/* Screenshots */}
              {project.screenshots && project.screenshots.length > 0 && (
                <div className="mt-10">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-400">
                    Screens
                  </h3>
                  <div className="-mx-6 flex gap-4 overflow-x-auto px-6 pb-2 md:-mx-10 md:px-10">
                    {project.screenshots.map((src, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={src}
                        src={src}
                        alt={`${project.title} screen ${i + 1}`}
                        loading="lazy"
                        className="h-[340px] w-auto flex-shrink-0 rounded-2xl border border-gray-100 object-cover shadow-sm md:h-[420px]"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Links */}
              <div className="mt-10 flex flex-col gap-6 border-t border-gray-100 pt-6 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link, i) => {
                    const Icon = LINK_ICONS[link.kind];
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                          i === 0
                            ? 'bg-black text-white hover:bg-gray-800'
                            : 'border border-gray-300 text-gray-900 hover:border-black'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {link.label}
                        <ArrowUpRight className="h-4 w-4 opacity-60" />
                      </a>
                    );
                  })}
                  <Link
                    href="/contact"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      project.links.length === 0
                        ? 'bg-black text-white hover:bg-gray-800'
                        : 'text-gray-900 underline-offset-4 hover:underline'
                    }`}
                  >
                    Start a similar project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {projects.length > 1 && (
                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <button
                      type="button"
                      onClick={() => onNavigate((index - 1 + projects.length) % projects.length)}
                      aria-label="Previous project"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-black hover:text-black"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <span className="min-w-[3rem] text-center text-sm tabular-nums text-gray-500">
                      {index + 1} / {projects.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate((index + 1) % projects.length)}
                      aria-label="Next project"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-black hover:text-black"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ProjectCover({ project }: { project: Project }) {
  if (project.standalone) {
    return (
      <StandaloneArt
        project={project}
        className="relative aspect-[4/3] w-full sm:aspect-[16/7]"
        logoSize="h-20 w-20 md:h-32 md:w-32"
      />
    );
  }
  if (!project.imageUrl) return null;
  return (
    <div
      className="aspect-[16/9] w-full bg-gray-100 bg-cover bg-center sm:aspect-[16/7]"
      style={{ backgroundImage: `url('${project.imageUrl}')` }}
      role="img"
      aria-label={project.title}
    />
  );
}

// Card art for projects that are not in Strapi (no designed image): logo and title on a dark field.
// The caller sets positioning and size through className.
export function StandaloneArt({
  project,
  className = '',
  logoSize = 'h-20 w-20 md:h-28 md:w-28',
}: {
  project: Project;
  className?: string;
  logoSize?: string;
}) {
  const accent = project.standalone?.accent ?? '#00FFBC';
  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-[#07090c] ${className}`}
      style={{
        backgroundImage: `radial-gradient(ellipse at 15% 20%, ${accent}55, transparent 55%), radial-gradient(ellipse at 85% 85%, #e0782f44, transparent 55%)`,
      }}
    >
      <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center md:flex-row md:gap-6 md:text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.standalone?.logo} alt="" className={`${logoSize} rounded-full`} />
        <span className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
          {project.title}
        </span>
      </div>
    </div>
  );
}
