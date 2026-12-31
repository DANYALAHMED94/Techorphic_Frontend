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
import { virginia } from './virginia';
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
  virginia,
];

// The same nine groups as the homepage service cards. Each page links to the others in its group,
// so add a new page to a group as well.
export const SERVICE_GROUPS: { name: string; pages: ServicePage[] }[] = [
  { name: 'Web Development', pages: [reactNextjs, vue, fullStack, pwa, ecommerce] },
  { name: 'Mobile Development', pages: [ios, android, reactNative, flutter, crossPlatform] },
  { name: 'Cloud Solutions', pages: [aws, azure, googleCloud, serverless, cloudMigration] },
  { name: 'AI & Machine Learning', pages: [aiChatbot, computerVision, predictiveAnalytics] },
  { name: 'Blockchain & Web3', pages: [smartContracts, web3] },
  { name: 'DevOps & Infrastructure', pages: [ciCd, dockerKubernetes, infrastructure] },
  { name: 'UI/UX Design', pages: [uiDesign, uxResearch, mobileAppDesign] },
  { name: 'Quality Assurance', pages: [qaTesting, performanceTesting, securityTesting] },
  { name: 'Data Analytics', pages: [businessIntelligence, dataEngineering] },
];

export const serviceGroup = (slug: string) =>
  SERVICE_GROUPS.find(({ pages }) => pages.some((page) => page.slug === slug));

export const servicePage = (slug: string) => LANDING_PAGES.find((page) => page.slug === slug);
