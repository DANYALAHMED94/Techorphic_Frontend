'use client';
import Link from 'next/link';
import type { ComponentProps } from 'react';

// Link to the services section of the homepage. When the section is on this page it only scrolls.
// A Next.js navigation would ignore a second click, and would reload the page data, which
// restarts the scroll effects.
export default function ServicesLink({
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href'>) {
  return (
    <Link
      {...props}
      href="/#services"
      onClick={(event) => {
        onClick?.(event);
        const section = document.getElementById('services');
        const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        if (!section || opensElsewhere) return;

        event.preventDefault();
        if (window.location.hash !== '#services') window.history.pushState(null, '', '#services');
        // The next frame, so that a phone menu closed by this click is already gone.
        requestAnimationFrame(() => section.scrollIntoView());
      }}
    />
  );
}
