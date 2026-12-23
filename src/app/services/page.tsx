import Navbar from '@/features/landing/nav/Navbar';
import AgencyLosAngeles from '@/features/services/AgencyLosAngeles';
import HeroSection from '@/features/services/HeroSection';
import SolutionsCarousel from '@/features/services/SolutionsCarousel';
import Technologies from '@/features/services/Technologies';
import WebDevelopmentProcess from '@/features/services/WebDevelopmentProcess';
import WhyTechorphic from '@/features/services/WhyUs';
import React from 'react';
import { fetchHomepage, fetchServicesPage } from '@/lib/api';
import { pageMetadata } from '@/lib/seo';
import { withServicesCopy } from '@/content/services';

export const metadata = pageMetadata({
  title: 'Web, Mobile & Cloud Development Services',
  description:
    'Custom web apps, mobile apps, MVPs, e-commerce, cloud, AI and UI/UX design. See what Techorphic builds and how a project runs from discovery to support.',
  path: '/services',
});

export default async function page() {
  const homepageData = await fetchHomepage();
  const servicesPageData = withServicesCopy(await fetchServicesPage());

  const caseStudiesData = homepageData?.case_studie?.[0] ?? {};
  const webDevProcessData = servicesPageData?.web_development_process || null;

  return (
    <div
      className="min-h-[100vh] w-full bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      {/* Original Navbar for hero section */}
      <div className="relative z-10">
        <Navbar />
      </div>
      <HeroSection
        caseStudies={caseStudiesData.case_studie_Image ?? []}
        servicesPage={servicesPageData ?? {}}
      />
      <AgencyLosAngeles data={servicesPageData?.PremierAgencySection || []} />
      <Technologies data={servicesPageData?.TechnologiesSection || []} />
      <WhyTechorphic data={servicesPageData?.Why_us || null} />
      <WebDevelopmentProcess data={webDevProcessData} />
      <SolutionsCarousel data={servicesPageData?.Solutions || null} />
    </div>
  );
}
