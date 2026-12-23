import type { ServicePage } from './types';
import { android } from './android';
import { aws } from './aws';
import { crossPlatform } from './cross-platform';
import { flutter } from './flutter';
import { fullStack } from './full-stack';
import { googleCloud } from './google-cloud';
import { ios } from './ios';
import { mobileAppDesign } from './mobile-app-design';
import { reactNextjs } from './react-nextjs';
import { serverless } from './serverless';

// Adding a page here publishes it at /<slug>. To link it from the homepage cards and list it in
// the sitemap, add it to constants/servicePages.ts as well.
export const LANDING_PAGES: ServicePage[] = [
  reactNextjs,
  fullStack,
  ios,
  android,
  flutter,
  crossPlatform,
  aws,
  googleCloud,
  serverless,
  mobileAppDesign,
];

export const servicePage = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug);
