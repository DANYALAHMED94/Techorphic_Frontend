'use client';

import { useCallback, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectModal, { StandaloneArt } from '@/features/landing/projects/ProjectModal';
import {
  buildProjects,
  gridSpan,
  type StrapiCaseStudyImage,
} from '@/features/landing/projects/types';

// The same projects as on the homepage, with the name under each picture because some pictures have their own text.
export default function Projects({ caseStudies }: { caseStudies: StrapiCaseStudyImage[] }) {
  const projects = useMemo(() => buildProjects(caseStudies), [caseStudies]);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const closeProject = useCallback(() => setOpenProject(null), []);

  return (
    <section
      className="bg-cover bg-center px-6 py-16 md:py-24"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center font-display text-3xl leading-tight md:mb-14 md:text-4xl lg:text-5xl">
          SOME OF OUR WORK
        </h2>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-10">
          {projects.map((project, index) => {
            const [span, ...height] = gridSpan(index, projects.length).split(' ');
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setOpenProject(index)}
                className={`group cursor-pointer rounded-xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00FFBC] ${span}`}
              >
                <span className={`relative block overflow-hidden rounded-xl ${height.join(' ')}`}>
                  {project.standalone ? (
                    <StandaloneArt
                      project={project}
                      className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <span
                      className="absolute inset-0 bg-gray-200 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                      style={{ backgroundImage: `url('${project.imageUrl}')` }}
                    />
                  )}
                </span>
                <span className="mt-4 flex items-center justify-between gap-4">
                  <span>
                    <span className="block text-xl font-bold">{project.title}</span>
                    <span className="block text-gray-700">{project.category}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white">
                    View project
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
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
