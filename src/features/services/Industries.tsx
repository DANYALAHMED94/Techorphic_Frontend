'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChartLine,
  Clapperboard,
  GraduationCap,
  HeartPulse,
  Hotel,
  House,
  Trophy,
  Users,
} from 'lucide-react';
import { INDUSTRIES } from '@/content/services';

const ICONS = {
  education: GraduationCap,
  healthcare: HeartPulse,
  finance: ChartLine,
  travel: Hotel,
  entertainment: Clapperboard,
  community: Users,
  property: House,
  sports: Trophy,
};

const SECONDS_PER_INDUSTRY = 6;

export default function Industries() {
  const [active, setActive] = useState(0);
  // Once a visitor picks an industry, it stays until they pick another one.
  const [picked, setPicked] = useState(false);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const playing = inView && !picked && !paused && !reduceMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setActive((current) => (current + 1) % INDUSTRIES.length),
      SECONDS_PER_INDUSTRY * 1000,
    );
    return () => clearTimeout(timer);
  }, [playing, active]);

  return (
    <section
      ref={sectionRef}
      className="bg-[linear-gradient(to_left,#0b4a39,#04140f_55%,#000)] px-6 py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="mb-4 font-display text-3xl leading-tight md:text-4xl lg:text-5xl">
            INDUSTRIES WE BUILD FOR
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            Real products we have built for our clients.
          </p>
        </div>

        <div
          className="grid gap-6 lg:grid-cols-2 lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:flex lg:flex-col">
            {INDUSTRIES.map(({ key, title, projects }, index) => {
              const Icon = ICONS[key];
              const selected = index === active;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActive(index);
                    setPicked(true);
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-2xl border p-3 text-left text-sm md:gap-3 sm:text-base font-bold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FFBC] md:p-4 lg:flex-1 lg:gap-5 lg:px-6 lg:text-2xl ${
                    selected
                      ? 'border-[#00FFBC] bg-[#00FFBC] text-black'
                      : 'border-white/20 bg-white/5 hover:border-[#00FFBC]'
                  }`}
                >
                  <Icon
                    aria-hidden
                    className={`h-6 w-6 shrink-0 lg:h-8 lg:w-8 ${selected ? '' : 'text-[#00FFBC]'}`}
                  />
                  <span>
                    {title}
                    <span
                      className={`block text-xs font-normal sm:text-sm lg:mt-1 lg:text-lg ${
                        selected ? 'text-black/80' : 'text-white/70'
                      }`}
                    >
                      {projects.map(({ name }) => name).join(', ')}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* The panels share one grid cell, so the section keeps its height when they change. */}
          <div className="grid overflow-hidden rounded-2xl border border-white/20 bg-black/40">
            {INDUSTRIES.map(({ key, src, image, projects }, index) => {
              const selected = index === active;
              return (
                <div
                  key={key}
                  aria-hidden={!selected}
                  className={`col-start-1 row-start-1 flex flex-col transition-[opacity,visibility] duration-700 ${
                    selected ? 'visible opacity-100' : 'invisible opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <Image
                      src={src}
                      alt={image}
                      width={1600}
                      height={1200}
                      sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
                      className={`aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out ${
                        selected ? 'scale-100' : 'scale-110'
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center gap-6 p-5 md:p-8">
                    {projects.map(({ name, description, links }) => (
                      <div key={name}>
                        <h3 className="text-xl font-bold md:text-2xl">{name}</h3>
                        <p className="mt-2 leading-relaxed text-white/80 md:text-lg">
                          {description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {links.map(({ label, href }) => (
                            <a
                              key={label}
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${name}: ${label} (opens in a new tab)`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#00FFBC]/15 px-4 py-1.5 text-[#00FFBC] transition-colors hover:bg-[#00FFBC] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FFBC]"
                            >
                              {label}
                              <ArrowUpRight aria-hidden className="h-4 w-4" />
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
