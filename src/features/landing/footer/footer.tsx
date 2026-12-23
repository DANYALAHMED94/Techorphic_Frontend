'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/site';

export default function Footer({ footer }: { footer: any }) {
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowToTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  if (!footer) return null; // wait for Strapi data

  return (
    <footer className="relative w-full bg-[#11E5AD] text-black">
      <div className="max-w-7xl mx-auto">
        {/* Company Name */}
        <div className="px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold pt-6 sm:pt-8 lg:pt-10">
            {footer.company_name || 'Techorphic'}
          </h3>
        </div>

        {/* Main Content Grid */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {/* Company Info */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex flex-col">
              <p className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-full sm:max-w-md lg:max-w-lg pr-0 sm:pr-4 lg:pr-8">
                {footer.description || ``}
              </p>
            </div>

            {/* Contact Info */}
            <div className="col-span-1 flex flex-col space-y-3 sm:space-y-4 text-sm sm:text-base order-2 sm:order-none">
              <div className="space-y-2 sm:space-y-3">
                <p className="font-medium">{footer.address || 'Sabzazar Scheme, Lahore'}</p>
                <p>
                  <a
                    href={`mailto:${footer.email || 'info@techorphic.com'}`}
                    className="hover:underline transition-all duration-200 hover:text-gray-700"
                  >
                    {footer.email || 'info@techorphic.com'}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${(footer.phone || '+92 323 140 48 85').replace(/[^+\d]/g, '')}`}
                    className="hover:underline transition-all duration-200 hover:text-gray-700"
                  >
                    {footer.phone || '+92 323 140 48 85'}
                  </a>
                </p>
              </div>

              <a
                href="https://calendly.com/techorphic-sales/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md text-sm sm:text-base font-semibold shadow-lg hover:bg-gray-800 transition-colors duration-200 w-fit mt-4 sm:mt-6 cursor-pointer inline-block"
              >
                LET&apos;S DISCUSS
              </a>
            </div>

            {/* Social Media Links */}
            <div className="col-span-1 flex flex-col space-y-3 sm:space-y-4 order-1 sm:order-none">
              <div className="flex flex-row sm:flex-col space-x-3 sm:space-x-0 sm:space-y-3 lg:space-y-4">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black text-[#22CDA0] flex-1 sm:flex-none sm:w-32 lg:w-36 py-2 sm:py-3 rounded-md text-sm sm:text-base font-semibold shadow-lg hover:bg-gray-800 transition-colors duration-200 text-center"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* To Top Button */}
          {showToTop && (
            <button
              type="button"
              onClick={scrollToTop}
              className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black text-white shadow-lg transition-colors duration-200 hover:bg-gray-800"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Copyright Section */}
        <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-t-2 border-black mx-4 sm:mx-6 lg:mx-8 text-sm sm:text-base lg:text-lg mt-12 sm:mt-16 lg:mt-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
            <p className="font-medium">
              All Rights Reserved | {footer.company_name || 'Techorphic'} |{' '}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
            </p>
            <p className="text-xs sm:text-sm text-gray-700">
              © {new Date().getFullYear()} {footer.company_name || 'Techorphic'} Developers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
