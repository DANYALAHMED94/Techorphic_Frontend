import React from 'react';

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
  return (
    <section className="w-full px-6 pt-16 pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto">
        {/* Main Content Grid */}
        <div className="flex flex-col w-full justify-between">
          {/* Left Column - Main Heading */}
          <div className="w-full md:w-[50%]">
            <h1
              className="font-bold leading-[48px] md:leading-[60px] mt-10 md:text-[50px] text-[40px] tracking-[-0.017em] text-[#020209]"
              style={{
                fontFamily: 'Orbitron Display, system-ui, -apple-system, sans-serif',
                verticalAlign: 'middle',
              }}
            >
              {servicesPage?.page_title || 'Web Development'}{' '}
              <span className="text-[#00FFBC]">{servicesPage?.city_name}</span>
            </h1>
          </div>

          <p className="font-[300] md:text-[33px] text-[22px] leading-[130%] tracking-[-1.7%] mt-8 md:mt-12 max-w-5xl">
            {extractText(servicesPage?.intro_paragraph)}
          </p>

          <p className="font-[300] md:text-[33px] text-[22px] leading-[130%] tracking-[-1.7%] mt-8 md:mt-12 max-w-5xl">
            Need something{' '}
            <span className="font-bold">
              {servicesPage?.highlighted_text || 'simple/built to scale?'}
            </span>
          </p>

          <p className="font-[300] md:text-[33px] text-[22px] leading-[130%] tracking-[-1.7%] max-w-5xl">
            {extractText(servicesPage?.second_paragraph) ||
              `Whatever stage you're at, Techorphic blends creativity and code to build exactly what your business needs.`}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
