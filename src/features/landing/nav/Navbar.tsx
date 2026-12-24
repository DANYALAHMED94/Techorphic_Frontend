'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ServicesLink from '@/components/custom/ServicesLink';
import LETSDISCUSS from '@/icons/LetsDiscuss';

// `dark` is for pages whose top section has a dark background.
const Navbar = ({ dark = false }: { dark?: boolean }) => {
  const linkColor = dark ? 'text-white hover:text-[#00FFBC]' : 'text-[#323232] hover:text-gray-900';

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="w-full px-4 sm:px-6 lg:px-10 py-4 sm:py-6">
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <Link
            href="/"
            className="text-2xl font-bold text-gray-800 hover:text-gray-600 transition-colors"
          >
            <Image
              src={dark ? '/logo-light.svg' : '/logo.svg'}
              alt="Techorphic Logo"
              width={200}
              height={45}
              className="w-auto h-8 sm:h-10 lg:h-12"
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex ml-auto items-center space-x-4 xl:space-x-6 text-[14px] xl:text-[15px] mr-20">
          <Link href="/" className={`${linkColor} font-[700] transition-colors whitespace-nowrap`}>
            Home
          </Link>
          <ServicesLink className={`${linkColor} font-[700] transition-colors whitespace-nowrap`}>
            Services
          </ServicesLink>
          <Link
            href="/blogs"
            className={`${linkColor} font-[700] transition-colors whitespace-nowrap`}
          >
            Blogs
          </Link>
          <Link
            href="/contact"
            className={`${linkColor} font-[700] transition-colors whitespace-nowrap`}
          >
            Contact Us
          </Link>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block flex-shrink-0 ">
          <a
            href="https://calendly.com/techorphic-sales/30min"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Let's discuss: book a call"
            className="inline-flex items-center justify-center h-[49px]"
          >
            <LETSDISCUSS dark={dark} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={toggleMobileMenu}
            className={`${linkColor} focus:outline-none p-2`}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        // Only opening is animated. Closing slowly would move the page after a link to a section
        // has already scrolled to it.
        className={`lg:hidden relative z-50 ${
          isMobileMenuOpen
            ? 'transition-all duration-300 ease-in-out max-h-[1000px] opacity-100 mt-4 pb-6'
            : 'max-h-0 opacity-0 overflow-hidden invisible'
        }`}
      >
        <div className={`border-t pt-4 ${dark ? 'border-white/20' : 'border-gray-200'}`}>
          <div className="flex flex-col space-y-3">
            <Link
              href="/"
              className={`${linkColor} font-[700] py-2 px-2 transition-colors`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
            <ServicesLink
              className={`${linkColor} font-[700] py-2 px-2 transition-colors`}
              onClick={closeMobileMenu}
            >
              Services
            </ServicesLink>
            <Link
              href="/blogs"
              className={`${linkColor} font-[700] py-2 px-2 transition-colors`}
              onClick={closeMobileMenu}
            >
              Blogs
            </Link>

            <Link
              href="/contact"
              className={`${linkColor} font-[700] py-2 px-2 transition-colors`}
              onClick={closeMobileMenu}
            >
              Contact Us
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              aria-label="Let's discuss"
              className="inline-flex items-center justify-center h-[49px] mt-2 mx-auto flex-shrink-0"
            >
              <LETSDISCUSS dark={dark} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
