'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WebDevelopmentProcessProps {
  data: {
    title?: string;
    description?: string;
    steps?: {
      id: number;
      title: string;
      items: { id: number; item_names: string }[];
    }[];
  } | null;
}

const WebDevelopmentProcess: React.FC<WebDevelopmentProcessProps> = ({ data }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const headerInView = useInView(headerRef, { once: false, amount: 0.3 });

  const processSteps = data?.steps || [];

  useEffect(() => {
    const cards = cardsRef.current;
    const container = scrollContainerRef.current;

    if (!container || cards.length === 0) return;

    const travel = () => Math.max(0, container.offsetWidth - window.innerWidth);

    const mm = gsap.matchMedia(sectionRef);
    // Phones get a plain stacked list; the pinned scroll needs room for the cards.
    mm.add('(min-width: 768px)', () => {
      gsap.to(cards, {
        x: () => -travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${travel()}`,
          invalidateOnRefresh: true,
          scrub: 1,
          pin: true,
        },
      });
    });

    return () => mm.revert();
  }, [processSteps]);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-0 overflow-hidden relative md:flex md:h-screen md:min-h-[600px] md:flex-col md:justify-center"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      {/* Header */}
      <div className="relative w-full z-10">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 50 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold px-4 font-display text-black mb-4 tracking-tight">
            {data?.title || 'OUR WEB DEVELOPMENT PROCESS'}
          </h2>
          <p className="text-lg md:text-xl text-gray-800 max-w-4xl mx-auto px-4 whitespace-pre-line">
            {data?.description ||
              'Be it a complex SaaS product, an interactive digital experience, or a powerful internal dashboard, our process keeps your build smart, focused, and aligned with your goals.'}
          </p>
        </motion.div>
      </div>

      {/* Cards Container */}
      <div className="mt-10 md:mt-14 w-full">
        <div
          ref={scrollContainerRef}
          // The side padding lines the first and last cards up with the edges of the page column.
          className="flex flex-col gap-4 px-6 md:w-max md:flex-row md:items-stretch md:gap-8 md:px-[max(1.5rem,calc((100vw-80rem)/2))] md:py-4"
        >
          {processSteps.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`md:flex-shrink-0 md:w-[320px] relative ${
                index % 2 === 0 ? 'md:-rotate-2' : 'md:rotate-2'
              }`}
              style={{ zIndex: index + 1 }}
            >
              <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 md:p-8 h-full relative overflow-hidden border border-gray-800">
                <h3
                  className="text-2xl font-bold mb-4 md:mb-8 leading-tight whitespace-pre-line"
                  style={{ color: '#00FFBC' }}
                >
                  {step.title}
                </h3>

                <div className="space-y-4">
                  {step.items?.map((item) => (
                    <div key={item.id} className="relative">
                      <div
                        className="text-base leading-relaxed whitespace-pre-line"
                        style={{ color: '#00FFBC' }}
                      >
                        {item.item_names}
                      </div>
                      {/* Underline effect */}
                      <div
                        className="h-px mt-2"
                        style={{ backgroundColor: '#00FFBC', opacity: 0.3 }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebDevelopmentProcess;
