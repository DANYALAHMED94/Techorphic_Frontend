import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { BASE_URL } from '@/lib/seo';

// The "Home > Services > Page" line, with the same trail in the form search engines read.
// The last entry is the current page. It is cut short where the line does not fit.
export default function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: trail.map(({ name, path }, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item: `${BASE_URL}${path}`,
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-x-2">
          {trail.map(({ name, path }, i) => (
            <li key={path} className="flex min-w-0 items-center gap-2 not-last:shrink-0">
              {i > 0 && <ChevronRight aria-hidden className="h-4 w-4 shrink-0" />}
              {i === trail.length - 1 ? (
                <span aria-current="page" className="truncate">
                  {name}
                </span>
              ) : (
                <Link href={path} className="underline underline-offset-4">
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
