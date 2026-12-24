// Copy for the Services page. It replaces the Strapi text, which named cities Techorphic has
// no confirmed office in and gave client numbers that contradicted the homepage. Icons,
// technologies and the process steps other than testing still come from Strapi.

import { servicePage } from '@/content/service-pages';

/* eslint-disable @typescript-eslint/no-explicit-any */

const block = (text: string) => [{ type: 'paragraph', children: [{ type: 'text', text }] }];

// The slugs are the service pages linked from each card.
const SERVICES: [title: string, description: string, slugs: string[]][] = [
  [
    'Custom Web Applications',
    'Portals, dashboards, internal tools and customer-facing platforms, built around how your team works.',
    ['full-stack-development', 'vue-js-development', 'progressive-web-app-development'],
  ],
  [
    'Websites',
    'Fast, mobile-friendly websites that explain what you do and make it easy to get in touch.',
    ['react-nextjs-development'],
  ],
  [
    'MVP Development',
    'A first working version of your product, small enough to launch early and improve with real user feedback.',
    ['full-stack-development', 'cross-platform-app-development'],
  ],
  [
    'Mobile App Development',
    'iOS and Android apps, including Flutter apps that share one codebase across both.',
    [
      'ios-app-development',
      'android-app-development',
      'react-native-development',
      'flutter-app-development',
      'cross-platform-app-development',
    ],
  ],
  [
    'Cloud Solutions',
    'Hosting, deployment and monitoring on AWS, Azure or Google Cloud, sized to your traffic and budget.',
    [
      'aws-integration',
      'azure-development',
      'google-cloud-development',
      'serverless-development',
      'cloud-migration',
    ],
  ],
  [
    'AI & Machine Learning',
    'Chatbots, document processing and predictions, added where they save your team or customers time.',
    ['ai-chatbot-development', 'computer-vision-development', 'predictive-analytics'],
  ],
  [
    'E-commerce Development',
    'Online stores with product management, payments and order handling that your team can run.',
    ['ecommerce-development'],
  ],
  [
    'UI/UX Design',
    'Wireframes, prototypes and finished screens, so you can see the product before it is built.',
    ['ui-design', 'ux-research-prototyping', 'mobile-app-design'],
  ],
  [
    'Quality Assurance',
    'Testing by hand and with automatic checks, to find problems before your customers do.',
    ['qa-testing', 'performance-testing', 'security-testing'],
  ],
  [
    'DevOps & Infrastructure',
    'Automated releases, repeatable cloud setups and monitoring that spots problems early.',
    ['ci-cd-setup', 'docker-kubernetes', 'cloud-infrastructure-monitoring'],
  ],
  [
    'Data Analytics',
    'Your numbers brought together from different systems and turned into clear dashboards.',
    ['business-intelligence', 'data-engineering'],
  ],
  [
    'Blockchain & Web3',
    'Smart contracts, and the websites and apps around them, such as wallet sign-in and crypto payments.',
    ['smart-contract-development', 'web3-development'],
  ],
];

const REASONS: [title: string, description: string][] = [
  ['Full-cycle support', 'One team from the first plan to launch and support afterwards.'],
  ['Clear communication', 'Clear timelines, regular updates and no jargon.'],
  ['Transparency', 'You see the scope, the cost and the progress at every stage.'],
  ['Custom approach', 'Each product is shaped around your users, goals and budget.'],
];

const INDUSTRIES: Record<string, string> = {
  'Healthcare Solutions': 'Tools that cut paperwork for clinicians and make care easier to manage.',
  'E-commerce & Retail':
    'Online stores and marketplaces that are simple to shop and simple to run.',
  'Financial Services': 'Web and mobile products for payments, reporting and customer accounts.',
  'Education & Learning': 'Learning platforms, exam portals and tools for teachers and students.',
  'Tech Startups':
    'First versions, new features and extra development capacity for growing products.',
};

// Strapi has a second testing step that repeats the first one. Both are shown as one.
const TESTING_STEP = 'Quality Assurance & Testing';
const REPEATED_TESTING_STEP = 'Automated & manual testing';
const TESTING_ITEMS = [
  'Automated & manual testing',
  'Load & performance testing',
  'Security checks',
  'User experience validation',
];

export function withServicesCopy(cms: any) {
  const agency = cms?.PremierAgencySection?.[0];
  const solutions = cms?.Solutions;
  const process = cms?.web_development_process;

  return {
    ...cms,
    page_title: 'Web, Mobile & Cloud',
    city_name: 'Development',
    intro_paragraph: block(
      'Techorphic works with startups and growing businesses to plan, design and build websites, web apps and mobile apps. Our team is based in Lahore and works with clients worldwide.',
    ),
    highlighted_text: 'simple, or built to scale?',
    second_paragraph: block(
      "Whatever stage you're at, we build what your business needs now and leave room for what comes next.",
    ),
    PremierAgencySection: [
      {
        id: agency?.id ?? 0,
        title: 'WHAT WE BUILD',
        description: block(
          'Pick one service or bring the whole project. We can join at any stage.',
        ),
        cta_button: 'Get a Free Estimation',
        cta_link: '/contact',
        ServiceItem: SERVICES.map(([title, description, slugs], id) => ({
          id,
          title,
          description: block(description),
          links: slugs.flatMap((slug) => {
            const page = servicePage(slug);
            return page ? [{ href: `/${slug}`, name: page.name }] : [];
          }),
        })),
      },
    ],
    Why_us: {
      ...cms?.Why_us,
      title: 'WHY TECHORPHIC?',
      subtitle: 'A development partner, not just a supplier',
      description: 'What working with us looks like:',
      cards: REASONS.map(([card_title, card_description], i) => ({
        id: i,
        ...cms?.Why_us?.cards?.[i],
        card_title,
        card_description,
      })),
    },
    web_development_process: process && {
      ...process,
      steps: (process.steps ?? [])
        .filter((step: any) => step.title?.trim() !== REPEATED_TESTING_STEP)
        .map((step: any) =>
          step.title?.trim() === TESTING_STEP
            ? { ...step, items: TESTING_ITEMS.map((item_names, id) => ({ id, item_names })) }
            : step,
        ),
    },
    Solutions: solutions && {
      ...solutions,
      title: 'INDUSTRIES WE BUILD FOR',
      description: 'The kinds of products we design and develop.',
      solution_card: (solutions.solution_card ?? []).map((card: any) => ({
        id: card.id,
        title: card.title?.trim(),
        description: INDUSTRIES[card.title?.trim()] ?? card.description,
        img: card.img,
      })),
    },
  };
}
