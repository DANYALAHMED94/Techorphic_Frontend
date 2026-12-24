'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceItem {
  id: number;
  title: string;
  description: BlocksContent;
  links?: { href: string; name: string }[];
}

interface PremierAgencySection {
  id: number;
  title: string;
  description: BlocksContent;
  cta_button: string;
  cta_link: string;
  ServiceItem: ServiceItem[];
}

export default function AgencyLosAngeles({ data }: { data: PremierAgencySection[] | [] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef(null);

  const section = Array.isArray(data) ? data[0] : null;
  const services = section?.ServiceItem || [];

  const headerInView = useInView(headerRef, { once: true, threshold: 0.3 });

  // GSAP Horizontal Scroll
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;

    if (!sectionEl || !scrollContainer) return;

    const mm = gsap.matchMedia(sectionRef);
    // Phones get a plain stacked list; the pinned scroll needs room for the cards.
    mm.add('(min-width: 768px)', () => {
      const travel = () => Math.max(0, scrollContainer.offsetWidth - sectionEl.offsetWidth);
      gsap.to(scrollContainer, {
        x: () => -travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${travel()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: 15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
  };

  const textRevealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const buttonVariants = {
    initial: { scale: 1, boxShadow: '0 4px 20px rgba(79, 209, 197, 0.3)' },
    hover: {
      scale: 1.05,
      boxShadow: '0 8px 30px rgba(79, 209, 197, 0.4)',
      transition: { duration: 0.2, ease: 'easeInOut' },
    },
    tap: { scale: 0.98, transition: { duration: 0.1 } },
  };

  return (
    <div className="bg-black text-white relative overflow-hidden">
      {/* Horizontal Section */}
      <section
        ref={sectionRef}
        className="pt-16 md:pt-0 overflow-hidden relative md:flex md:h-screen md:min-h-[600px] md:flex-col md:justify-center"
      >
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="mx-auto w-full max-w-7xl px-6 pb-8 md:pb-10 text-center relative z-10"
        >
          <motion.h2
            variants={textRevealVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-[400] font-display mb-4"
          >
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="block"
            >
              {section?.title || 'Premier Agency Section'}
            </motion.span>
          </motion.h2>

          <motion.div
            variants={textRevealVariants}
            transition={{ delay: 0.8 }}
            className="text-lg md:text-xl lg:text-xl text-gray-300 max-w-5xl mx-auto leading-relaxed"
          >
            {section?.description ? <BlocksRenderer content={section.description} /> : ''}
          </motion.div>
        </motion.div>

        {/* Services Cards */}
        <div
          ref={scrollContainerRef}
          // The side padding lines the first and last cards up with the edges of the page column.
          className="flex flex-col gap-4 px-6 md:w-max md:flex-row md:items-stretch md:gap-6 md:px-[max(1.5rem,calc((100vw-80rem)/2))]"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              className="md:flex-shrink-0 md:w-[380px] group bg-transparent rounded-2xl border text-[#00FFBC] border-[#00FFBC]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="rounded-2xl p-6 md:p-8 md:min-h-[370px] relative overflow-hidden">
                <div className="relative z-10 h-full flex flex-col">
                  <motion.h3
                    className="text-2xl md:text-3xl font-bold text-[#00FFBC] mb-3 md:mb-6 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {service.title}
                  </motion.h3>

                  <motion.div
                    className="text-[#00FFBC] text-base md:text-lg leading-relaxed flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    {service.description ? <BlocksRenderer content={service.description} /> : ''}
                  </motion.div>

                  {service.links && service.links.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {service.links.map(({ href, name }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            className="group/link rounded-sm text-base font-medium text-[#00FFBC] underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FFBC]"
                          >
                            {name.slice(0, name.lastIndexOf(' ') + 1)}
                            {/* Keeps the arrow on the same line as the last word. */}
                            <span className="whitespace-nowrap">
                              {name.slice(name.lastIndexOf(' ') + 1)}
                              <ArrowRight
                                aria-hidden
                                className="ml-2 inline h-4 w-4 transition-transform group-hover/link:translate-x-1"
                              />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      {section?.cta_button && (
        <div className="bg-black py-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center"
          >
            <motion.a
              href={section.cta_link || '#'}
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="bg-[#00FFBC] text-black font-[400] cursor-pointer px-12 py-3 rounded-[16px] text-xl relative overflow-hidden inline-block"
            >
              <motion.div className="absolute inset-0" />
              <span className="relative z-10">{section.cta_button}</span>
            </motion.a>
          </motion.div>
        </div>
      )}
    </div>
  );
}
