'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectModal, { StandaloneArt } from '@/features/landing/projects/ProjectModal';
import {
  buildProjects,
  gridSpan,
  type StrapiCaseStudyImage,
} from '@/features/landing/projects/types';
import ServiceCards, { type ServiceCategory } from './ServiceCards';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CaseStudiesData {
  title: string;
  description: string;
  case_studie_Image: StrapiCaseStudyImage[];
  case_studies_footer_description: string;
  explore_button: string;
  explore_button_link: string;
}

interface ServicesOverviewProps {
  data: {
    title: string;
    subtitle: string;
    cta_title: string;
    cta_description: string;
    cta_button: string;
    ServicesCategory: ServiceCategory[];
  };
  caseStudies?: CaseStudiesData | null;
}

export default function ServicesOverview({
  data,
  caseStudies: caseStudiesProp,
}: ServicesOverviewProps) {
  // Project popup: index into `projects`, or null when closed
  const [openProject, setOpenProject] = useState<number | null>(null);
  const closeProject = useCallback(() => setOpenProject(null), []);
  const projects = useMemo(
    () => buildProjects(caseStudiesProp?.case_studie_Image),
    [caseStudiesProp],
  );

  const wrapperRef = useRef<HTMLDivElement>(null);

  // Other refs
  const caseStudiesRef = useRef(null);
  const ctaRef = useRef(null);

  // InView hooks - must be called before any conditional returns
  const caseStudiesInView = useInView(caseStudiesRef, { once: true, amount: 0.1 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 });

  // Arriving at /#services: the pinned sections above only get their full height once GSAP has
  // set them up, which leaves the browser's own jump too high. Scroll again each time GSAP
  // re-measures the page, until the visitor takes over or the page has settled.
  useEffect(() => {
    if (window.location.hash !== '#services') return;

    const scrollToSection = () => wrapperRef.current?.scrollIntoView();
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const stop = () => {
      ScrollTrigger.removeEventListener('refresh', scrollToSection);
      inputs.forEach((name) => window.removeEventListener(name, stop));
      clearTimeout(timer);
    };
    const timer = setTimeout(stop, 3000);

    ScrollTrigger.addEventListener('refresh', scrollToSection);
    inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    ScrollTrigger.refresh();
    return stop;
  }, []);

  // Error handling for undefined data
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">Error: Services data is not available</div>
      </div>
    );
  }

  const { title, subtitle, cta_title, cta_description, cta_button, ServicesCategory } = data;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  const caseStudyVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 40,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const buttonVariants = {
    initial: {
      scale: 1,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    hover: {
      scale: 1.05,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      transition: {
        duration: 0.15,
        ease: 'easeInOut',
      },
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1,
      },
    },
  };

  return (
    <div
      id="services"
      ref={wrapperRef}
      className="w-full bg-cover bg-center relative "
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <ServiceCards title={title} subtitle={subtitle} categories={ServicesCategory} />

      {/* Call to Action Section */}
      <div className="bg-gray-800 relative" style={{ backgroundImage: "url('/hero-bg-2.svg')" }}>
        <div className="container mx-auto px-4 py-16 relative z-10 bg-transparent">
          <motion.div
            ref={ctaRef}
            initial="hidden"
            animate={ctaInView ? 'visible' : 'hidden'}
            variants={containerVariants}
            className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto mb-16"
            style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
          >
            <motion.div variants={itemVariants} className="text-center lg:text-left mb-6 lg:mb-0">
              <p className="text-2xl md:text-3xl text-gray-700">{cta_title}</p>
              <p className="text-2xl md:text-3xl text-gray-700">{cta_description}</p>
            </motion.div>
            <motion.a
              href="/contact"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="bg-black text-white px-12 py-3 rounded-md text-xl relative overflow-hidden group"
            >
              <motion.div className="absolute inset-0" transition={{ duration: 0.15 }} />
              <span className="relative z-10">{cta_button}</span>
            </motion.a>
          </motion.div>

          {/* Case Studies Section */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-10 gap-6 mb-16 max-w-7xl mx-auto"
          >
            {projects.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                variants={caseStudyVariants}
                onClick={() => setOpenProject(index)}
                aria-label={`View project: ${project.title}`}
                className={`group relative cursor-pointer overflow-hidden rounded-xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00FFBC] ${gridSpan(index, projects.length)}`}
              >
                {project.standalone ? (
                  <StandaloneArt
                    project={project}
                    className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="absolute inset-0 bg-gray-200 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${project.imageUrl}')` }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 opacity-100 transition-all duration-300 md:translate-y-2 md:p-6 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  <div className="hidden md:block">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#00FFBC]">
                      {project.category}
                    </p>
                    <p className="text-xl font-bold text-white">{project.title}</p>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black shadow-lg">
                    View project
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Project details popup */}
      <ProjectModal
        projects={projects}
        index={openProject}
        onClose={closeProject}
        onNavigate={setOpenProject}
      />
    </div>
  );
}
