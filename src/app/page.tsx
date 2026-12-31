// app/page.tsx
import { fetchHomepage } from '@/lib/api';
import HeroSection from '@/features/landing/hero/HeroSection';
import IndustryLeaders from '@/features/landing/industryLeaders/IndustryLeaders';
import Navbar from '@/features/landing/nav/Navbar';
import ProjectsSection from '@/features/landing/projects/ProjectsSection';
import ServicesOverview from '@/features/landing/servicesOverview/servicesOverview';
import WhoWeAre from '@/features/landing/whoweare/WhoWeAre';
import FocusedAreasCards from '@/features/landing/whoweare/FocusedAreasCards';
import PageWrapper from './PageWrapper';
import { SITE_URL, SOCIAL_LINKS } from '@/lib/site';

export const revalidate = 60;

// ✅ Page Metadata (SEO)
export const metadata = {
  title: 'Techorphic | Scalable Software Development Services',
  description:
    'Techorphic designs and builds custom websites, web apps and mobile apps for startups and growing businesses.',
  alternates: { canonical: '/' },
  keywords: [
    'Techorphic',
    'software development',
    'custom apps',
    'scalable solutions',
    'healthcare software',
    'enterprise applications',
  ],
  openGraph: {
    title: 'Techorphic | Scalable Software Development',
    description: 'Custom websites, web apps and mobile apps for startups and growing businesses.',
    url: SITE_URL,
    siteName: 'Techorphic',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Techorphic Software Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techorphic | Scalable Software Development',
    description: 'Custom websites, web apps and mobile apps for startups and growing businesses.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default async function Home() {
  const homepageData = await fetchHomepage();

  if (!homepageData) {
    return <div className="p-4 text-red-500">❌ Failed to load homepage data</div>;
  }

  const industryLeadersData = homepageData.IndustryLeadersChoiceSection;

  const whoWeAreRaw = homepageData.WhoWeAre?.[0];
  const whoWeAreData = whoWeAreRaw
    ? {
        title: whoWeAreRaw.title,
        first_paragraph: whoWeAreRaw.paragraph_1?.[0]?.children?.[0]?.text || '',
        // paragraph_2 states a team size that conflicts with other figures, so it stays hidden
        // until the number is confirmed.
        middle_paragraph: '',
        second_paragraph: whoWeAreRaw.paragraph_3?.[0]?.children?.[0]?.text || '',
        final_paragraph: whoWeAreRaw.paragraph_4?.[0]?.children?.[0]?.text || '',
      }
    : null;

  const coreSolutionData = homepageData.CoreSolution?.[0] || null;

  return (
    <PageWrapper>
      {/* Company details for search engines and AI assistants. A plain script tag, so they are in
          the page itself: many crawlers do not run the code that next/script needs. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Techorphic',
            url: SITE_URL,
            logo: `${SITE_URL}/logo.svg`,
            sameAs: SOCIAL_LINKS.map((link) => link.href),
          }).replace(/</g, '\\u003c'),
        }}
      />

      {/* HERO SECTION */}
      <div
        className="min-h-[100vh] w-full bg-cover bg-center relative"
        style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
      >
        <div className="relative z-10">
          <Navbar />
        </div>
        <HeroSection
          title={homepageData.title}
          subtitle={homepageData.subtitle}
          description={homepageData.description}
          technologies={homepageData.technology}
          ctaButtons={homepageData.cta_buttons}
        />
      </div>

      {/* INDUSTRY LEADERS SECTION */}
      {industryLeadersData ? (
        <>
          <IndustryLeaders
            top_headline={industryLeadersData.top_headline}
            bottom_headline={industryLeadersData.bottom_headline}
            footer_description={industryLeadersData.footer_description}
            features={(industryLeadersData.features || []).filter(
              (f: { title_line1?: string }) => !f.title_line1?.includes('100%'),
            )}
            choice_video={industryLeadersData.choice_video}
          />
        </>
      ) : (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-gray-600">Industry leaders content not available</div>
        </div>
      )}

      {/* WHO WE ARE */}
      {whoWeAreData && (
        <>
          <WhoWeAre data={whoWeAreData} />
          <FocusedAreasCards data={whoWeAreRaw.focus_areas || []} />
        </>
      )}

      {/* SERVICES */}
      {coreSolutionData && <ServicesOverview data={coreSolutionData} />}

      <ProjectsSection />
    </PageWrapper>
  );
}
