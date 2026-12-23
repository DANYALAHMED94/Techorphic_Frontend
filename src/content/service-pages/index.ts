import type { ServicePage } from './types';
import { android } from './android';
import { aws } from './aws';
import { crossPlatform } from './cross-platform';
import { flutter } from './flutter';
import { ios } from './ios';
import { reactNextjs } from './react-nextjs';

// Adding a page here publishes it at /<slug>. To link it from the homepage cards and list it in
// the sitemap, add it to constants/servicePages.ts as well.
export const LANDING_PAGES: ServicePage[] = [
  reactNextjs,
  ios,
  android,
  flutter,
  crossPlatform,
  aws,
];

export const servicePage = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug);
