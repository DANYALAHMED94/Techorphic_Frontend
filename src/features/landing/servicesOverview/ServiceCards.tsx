'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_PAGES } from '@/constants/servicePages';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ServiceCategory {
  id: number;
  category_title: string;
  servicename: Array<{
    id: number;
    name: string;
  }>;
}

interface ServiceCardsProps {
  title: string;
  subtitle: string;
  categories: ServiceCategory[];
}

// The sideways-scrolling service cards, shared by the homepage and the Services page.
export default function ServiceCards({ title, subtitle, categories }: ServiceCardsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });

  // GSAP Horizontal Scroll Setup
  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;

    if (!section || !scrollContainer) return;

    const mm = gsap.matchMedia(sectionRef);
    // Phones get a plain stacked list; the pinned scroll needs room for the cards.
    mm.add('(min-width: 768px)', () => {
      const totalScroll = scrollContainer.scrollWidth - section.offsetWidth;
      gsap.to(scrollContainer, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${scrollContainer.scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const getCardRotation = (index: number) => {
    return index % 2 === 0 ? 'md:-rotate-2' : 'md:rotate-2';
  };

  const services =
    categories?.map((category) => ({
      title: category.category_title,
      items: category.servicename?.map((service) => service.name.replace(/\n+/g, '').trim()) || [],
    })) || [];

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

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: 15,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
    hover: {},
  };

  const textRevealVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="md:h-screen pb-12 md:pb-0 overflow-hidden relative -mt-8 bg-transparent"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <div className="container mx-auto px-4 pt-20 relative z-10">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="text-center"
        >
          <motion.h2
            variants={textRevealVariants}
            className=" mx-auto max-w-[700px] text-3xl md:text-5xl mb-4 md:mb-8 text-gray-800 font-display font-bold"
          >
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {title}
            </motion.span>
          </motion.h2>
          <motion.p
            variants={textRevealVariants}
            transition={{ delay: 0.6 }}
            className="mx-auto max-w-[400px] font-[400] text-xl md:text-2xl text-gray-700"
          >
            {subtitle}
          </motion.p>
        </motion.div>
      </div>
      <div
        ref={scrollContainerRef}
        className="flex flex-col gap-4 px-4 mt-8 md:flex-row md:gap-0 md:px-0 md:h-fit md:w-[var(--track)] md:items-center md:absolute md:mt-5"
        style={{ '--track': `${services.length * 350}px` } as React.CSSProperties}
      >
        {services.map((service, index) => (
          <div
            key={index}
            className={`relative group md:flex-shrink-0 md:w-[350px] ${getCardRotation(index)} rounded-2xl md:mx-4 flex items-center bg-black`}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover="hover"
              className="p-6 h-full relative overflow-hidden md:min-h-[350px] w-full"
            >
              <motion.h3
                className="text-2xl md:text-3xl font-bold text-[#00FFBC] mb-4 md:mb-8 leading-tight"
                transition={{ duration: 0.2 }}
              >
                {service.title}
              </motion.h3>

              <div className="space-y-2">
                {service.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    className="group/item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.05 + itemIndex * 0.03,
                      duration: 0.4,
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      {SERVICE_PAGES[item] ? (
                        <Link
                          href={SERVICE_PAGES[item]}
                          className="group/link inline-flex items-center gap-2 rounded-sm text-lg font-medium text-[#00FFBC] underline decoration-2 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FFBC]"
                        >
                          {item}
                          <ArrowRight
                            aria-hidden
                            className="h-5 w-5 shrink-0 transition-transform group-hover/link:translate-x-1"
                          />
                        </Link>
                      ) : (
                        <p className="text-[#00FFBC] text-lg font-medium">{item}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
