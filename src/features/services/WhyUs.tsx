'use client';

import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

interface Card {
  id: number;
  card_title: string;
  card_description: string;
  icon?: {
    url: string;
    alternativeText?: string;
  };
}

interface WhyUsData {
  title?: string;
  subtitle?: string;
  description?: string;
  cards?: Card[];
}

export default function WhyTechorphic({ data }: { data: WhyUsData }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const cardRotations = useMemo(() => [-8, 4, -3, 6], []);

  useEffect(() => {
    if (!data?.cards) return;

    const mm = gsap.matchMedia(sectionRef);
    // Phones and tablets get a plain grid; the pinned scroll needs room for all four cards.
    mm.add('(min-width: 1280px)', () => {
      const cardWidth = 280;
      const cardSpacing = 40;
      const totalCardWidth = cardWidth + cardSpacing;
      const cardsPerRow = data.cards?.length || 4;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${cardsPerRow * 250 + 400}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Set initial state for all cards
      gsap.set(cardsRef.current, {
        x: window.innerWidth + 200,
        y: 0,
        rotateZ: 15,
        opacity: 0,
        scale: 0.8,
      });

      // Animate cards in sequence
      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        const centerOffset = ((cardsPerRow - 1) * totalCardWidth) / 2;
        const targetX = i * totalCardWidth - centerOffset;

        tl.to(
          card,
          {
            x: targetX,
            y: 0,
            rotateZ: cardRotations[i % cardRotations.length],
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: 'back.out(1.2)',
          },
          i * 0.2,
        );
      });

      tl.to(
        cardsRef.current,
        {
          rotateZ: (i) => cardRotations[i % cardRotations.length] * 0.5,
          duration: 1,
          ease: 'power2.inOut',
        },
        1.5 + cardsPerRow * 0.2,
      );
    });

    return () => mm.revert();
  }, [data?.cards, cardRotations]);

  return (
    <div
      ref={sectionRef}
      className="bg-black xl:h-screen xl:min-h-[640px] flex flex-col w-full bg-cover bg-center items-center justify-center px-6 py-16 md:py-20 xl:py-0 relative overflow-hidden"
      style={{ backgroundImage: "url('/features-bg.svg')" }}
    >
      <div className="max-w-6xl w-full text-center relative z-10">
        {/* Title */}
        <div className="mb-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white leading-tight">
            {data?.title}
          </h2>
        </div>

        {/* Subtitle */}
        <div className="mb-3">
          <h2 className="text-2xl md:text-3xl font-bold text-white/90 leading-tight">
            {data?.subtitle}
          </h2>
        </div>

        {/* Description */}
        <div className="mb-8 md:mb-10 max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-white/80 leading-relaxed">{data?.description}</p>
        </div>

        {/* Cards */}
        <div className="relative w-full max-w-7xl grid gap-4 md:grid-cols-2 md:gap-6 xl:flex xl:h-[380px] xl:justify-center xl:items-center">
          {data?.cards?.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="xl:absolute"
              style={{ zIndex: data.cards!.length - index }}
            >
              <div className="group relative h-full xl:w-[280px]">
                <div className="relative rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:-translate-y-2 h-full xl:h-[320px] flex flex-col">
                  {/* Glow */}
                  <div className="absolute inset-0 bg-[#00E2A6] rounded-3xl"></div>

                  {/* Icon */}
                  <div className="relative">
                    {card.icon?.url && (
                      <Image
                        src={card.icon.url || '/placeholder.svg'}
                        alt={card.icon.alternativeText || card.card_title}
                        width={60}
                        height={60}
                        className="mx-auto mb-4"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="relative flex-1">
                    <h3 className="text-2xl lg:text-3xl font-bold text-black/90 mb-4 leading-tight">
                      {card.card_title}
                    </h3>
                    <p className="text-base text-black/80 leading-relaxed">
                      {card.card_description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
