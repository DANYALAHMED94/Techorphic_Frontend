'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import ServiceCards, { type ServiceCategory } from './ServiceCards';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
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
}

export default function ServicesOverview({ data }: ServicesOverviewProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Other refs
  const ctaRef = useRef(null);

  // InView hooks - must be called before any conditional returns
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
            className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto"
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
        </div>
      </div>
    </div>
  );
}
