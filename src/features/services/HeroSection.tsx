import React from 'react';
import Image from 'next/image';
import Navbar from '@/features/landing/nav/Navbar';

interface HeroSectionProps {
  servicesPage?: any; // ✅ added servicesPage prop
}

// helper function to safely extract plain text from Strapi rich text blocks
const extractText = (blocks: any[]): string => {
  if (!blocks || !Array.isArray(blocks)) return '';
  return blocks
    .map((block) => block?.children?.map((child: any) => child?.text || '').join(' '))
    .join(' ');
};

const HeroSection: React.FC<HeroSectionProps> = ({ servicesPage }) => {
  const paragraph = 'text-lg leading-relaxed md:text-2xl md:leading-relaxed';

  return (
    <div className="bg-[radial-gradient(circle_at_80%_45%,#0f7a5c,#0b4a39_30%,#04140f_65%,#000)] text-white">
      <Navbar dark />
      <section className="px-6 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-[40px] leading-[1.2] md:text-[50px]">
              {servicesPage?.page_title || 'Web Development'}{' '}
              <span className="text-[#00FFBC]">{servicesPage?.city_name}</span>
            </h1>
            <p className={`mt-8 ${paragraph}`}>{extractText(servicesPage?.intro_paragraph)}</p>
            <p className={`mt-8 ${paragraph}`}>
              Need something{' '}
              <span className="font-bold">
                {servicesPage?.highlighted_text || 'simple/built to scale?'}
              </span>
            </p>
            <p className={paragraph}>
              {extractText(servicesPage?.second_paragraph) ||
                `Whatever stage you're at, Techorphic blends creativity and code to build exactly what your business needs.`}
            </p>
          </div>
          <Image
            src="/sectors/our-apps.webp"
            alt="Three apps we built: Pathzi, Hoyaal and Shifakom"
            width={1280}
            height={1200}
            priority
            sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
            className="mx-auto w-full max-w-[620px]"
          />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
