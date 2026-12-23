import type { ServicePage } from './types';
import { aiChatbot } from './ai-chatbot';
import { android } from './android';
import { aws } from './aws';
import { azure } from './azure';
import { businessIntelligence } from './business-intelligence';
import { ciCd } from './ci-cd';
import { cloudMigration } from './cloud-migration';
import { computerVision } from './computer-vision';
import { crossPlatform } from './cross-platform';
import { dataEngineering } from './data-engineering';
import { dockerKubernetes } from './docker-kubernetes';
import { ecommerce } from './ecommerce';
import { flutter } from './flutter';
import { fullStack } from './full-stack';
import { googleCloud } from './google-cloud';
import { infrastructure } from './infrastructure';
import { ios } from './ios';
import { mobileAppDesign } from './mobile-app-design';
import { performanceTesting } from './performance-testing';
import { predictiveAnalytics } from './predictive-analytics';
import { pwa } from './pwa';
import { qaTesting } from './qa-testing';
import { reactNative } from './react-native';
import { reactNextjs } from './react-nextjs';
import { securityTesting } from './security-testing';
import { serverless } from './serverless';
import { smartContracts } from './smart-contracts';
import { uiDesign } from './ui-design';
import { uxResearch } from './ux-research';
import { vue } from './vue';
import { web3 } from './web3';

// Adding a page here publishes it at /<slug>. To link it from the homepage cards and list it in
// the sitemap, add it to constants/servicePages.ts as well.
export const LANDING_PAGES: ServicePage[] = [
  reactNextjs,
  vue,
  fullStack,
  pwa,
  ecommerce,
  ios,
  android,
  reactNative,
  flutter,
  crossPlatform,
  aws,
  azure,
  googleCloud,
  serverless,
  cloudMigration,
  aiChatbot,
  computerVision,
  predictiveAnalytics,
  smartContracts,
  web3,
  ciCd,
  dockerKubernetes,
  infrastructure,
  uiDesign,
  uxResearch,
  mobileAppDesign,
  qaTesting,
  performanceTesting,
  securityTesting,
  businessIntelligence,
  dataEngineering,
];

export const servicePage = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug);
