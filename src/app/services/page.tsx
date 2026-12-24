import Navbar from '@/features/landing/nav/Navbar';
import ServiceCards from '@/features/landing/servicesOverview/ServiceCards';
import HeroSection from '@/features/services/HeroSection';
import SolutionsCarousel from '@/features/services/SolutionsCarousel';
import Technologies from '@/features/services/Technologies';
import WebDevelopmentProcess from '@/features/services/WebDevelopmentProcess';
import WhyTechorphic from '@/features/services/WhyUs';
import Projects from '@/features/services/Projects';
import Link from 'next/link';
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
      <HeroSection servicesPage={servicesPageData ?? {}} />
      <ServiceCards
        title="What We Build"
        subtitle="Pick one service or bring the whole project"
        categories={homepageData?.CoreSolution?.[0]?.ServicesCategory ?? []}
      />
      <div className="px-6 pb-16 text-center md:py-16">
        <Link
          href="/contact"
          className="inline-block rounded-[16px] bg-black px-12 py-3 text-xl text-white transition hover:bg-gray-800"
        >
          Get a Free Estimation
        </Link>
      </div>
      <Projects caseStudies={caseStudiesData.case_studie_Image ?? []} />
      <Technologies data={servicesPageData?.TechnologiesSection || []} />
      <WhyTechorphic data={servicesPageData?.Why_us || null} />
      <WebDevelopmentProcess data={webDevProcessData} />
      <SolutionsCarousel data={servicesPageData?.Solutions || null} />
      <section
        className="bg-white bg-cover bg-center px-6 py-16 text-center md:py-24"
        style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
      >
        <h2 className="font-display text-3xl leading-tight md:text-4xl lg:text-5xl">
          TELL US WHAT YOU NEED
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed md:text-xl">
          Not sure which service fits? Describe your project and we will help you work it out.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-[16px] bg-black px-12 py-3 text-xl text-white transition hover:bg-gray-800"
        >
          Contact Us
        </Link>
      </section>
    </div>
  );
}
