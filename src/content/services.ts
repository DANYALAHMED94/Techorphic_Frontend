// Copy for the Services page. It replaces the Strapi text, which named cities Techorphic has
// no confirmed office in and gave client numbers that contradicted the homepage. Icons,
// technologies and the process steps other than testing still come from Strapi. The service cards
// are the homepage's, from the Strapi homepage entry.

/* eslint-disable @typescript-eslint/no-explicit-any */

const block = (text: string) => [{ type: 'paragraph', children: [{ type: 'text', text }] }];

const REASONS: [title: string, description: string][] = [
  ['Full-cycle support', 'One team from the first plan to launch and support afterwards.'],
  ['Clear communication', 'Clear timelines, regular updates and no jargon.'],
  ['Transparency', 'You see the scope, the cost and the progress at every stage.'],
  ['Custom approach', 'Each product is shaped around your users, goals and budget.'],
];

// Only industries where Techorphic has a finished project. The pictures show the projects' real
// screens. `image` is the picture's description for screen readers. Give a changed picture a new
// file name, because the old one stays cached.
export const INDUSTRIES = [
  {
    key: 'education',
    title: 'Education',
    src: '/sectors/refocused-pathzi.webp',
    image: 'The Refocused website on a computer and the Pathzi app on a phone',
    projects: [
      {
        name: 'Refocused',
        description:
          'Programmes that support pupils’ social, emotional and mental health in UK schools, with a platform that tracks their progress.',
        links: [{ label: 'Website', href: 'https://www.refocused.uk/' }],
      },
      {
        name: 'Pathzi',
        description:
          'A careers app for UK students. They swipe through careers, compare the routes in and get a step-by-step plan.',
        links: [
          { label: 'Website', href: 'https://pathzi.co.uk/' },
          { label: 'App Store', href: 'https://apps.apple.com/us/app/pathzi/id6758307107' },
          {
            label: 'Google Play',
            href: 'https://play.google.com/store/apps/details?id=com.pathzi.app',
          },
        ],
      },
    ],
  },
  {
    key: 'healthcare',
    title: 'Healthcare',
    src: '/sectors/shifakom.webp',
    image: 'Three screens of the Shifakom app: choosing a role, a video visit and a doctor’s hours',
    projects: [
      {
        name: 'Shifakom',
        description:
          'A free app that connects clinics, volunteer doctors and patients. It handles appointments, patient records and video visits.',
        links: [
          { label: 'App Store', href: 'https://apps.apple.com/us/app/shifakom/id6757705131' },
          {
            label: 'Google Play',
            href: 'https://play.google.com/store/apps/details?id=techorphic.com.shifa_app',
          },
        ],
      },
    ],
  },
  {
    key: 'finance',
    title: 'Finance',
    src: '/sectors/heydividend.webp',
    image: 'Three screens of the HeyDividend app: the AI assistant, a portfolio and the calendar',
    projects: [
      {
        name: 'HeyDividend',
        description:
          'An app that tracks income from dividend investments. It has a payment calendar, risk checks and an AI assistant that answers questions about the portfolio.',
        links: [
          { label: 'App Store', href: 'https://apps.apple.com/us/app/heydividend/id6761496728' },
        ],
      },
    ],
  },
  {
    key: 'travel',
    title: 'Travel & Hotels',
    src: '/sectors/hoyaal.webp',
    image: 'The Hoyaal hotel booking website on a computer and on a phone',
    projects: [
      {
        name: 'Hoyaal',
        description:
          'Hotel booking across Somalia and Ethiopia. We built the guest app, a dashboard for hotels and a dashboard for the company’s own staff.',
        links: [{ label: 'Website', href: 'https://www.hoyaal.com/' }],
      },
    ],
  },
  {
    key: 'entertainment',
    title: 'Entertainment',
    src: '/sectors/indie-films.webp',
    image: 'Two screens of the Indie Films R Us app: this week’s top films and the home screen',
    projects: [
      {
        name: 'Indie Films R Us',
        description:
          'A streaming service for independent films, where viewers pay only for what they watch. We built the app, the website and the dashboard for filmmakers and admins.',
        links: [
          { label: 'Website', href: 'https://indiefilmsrus.com/' },
          {
            label: 'App Store',
            href: 'https://apps.apple.com/us/app/indie-films-r-us/id6739507017',
          },
        ],
      },
    ],
  },
  {
    key: 'community',
    title: 'Social & Community',
    src: '/sectors/owensboro.webp',
    image:
      'Three pictures of The Owensboro App, with its events and groups screens and the city at night',
    projects: [
      {
        name: 'The Owensboro App',
        description:
          'One app for the city of Owensboro, Kentucky. People find local events and businesses, join groups, chat and make friends.',
        links: [
          { label: 'Website', href: 'https://theowensboroapp.com' },
          {
            label: 'App Store',
            href: 'https://apps.apple.com/us/app/the-owensboro-app/id6753979431',
          },
          {
            label: 'Google Play',
            href: 'https://play.google.com/store/apps/details?id=com.techorphic.TheOwensboroApp',
          },
        ],
      },
    ],
  },
  {
    key: 'property',
    title: 'Property & Real Estate',
    src: '/sectors/otolet.webp',
    image: 'The OTO~Let website on a computer and on a phone',
    projects: [
      {
        name: 'OTO~Let',
        description:
          'A tenant screening platform for landlords and organisations in South Africa. It helps them check tenants and prevent rental fraud.',
        links: [{ label: 'Website', href: 'https://otolet.africa/' }],
      },
    ],
  },
  {
    key: 'sports',
    title: 'Sports',
    src: '/sectors/yora-score.webp',
    image: 'Three screens of the Yora Score app: a team line-up, coming matches and match details',
    projects: [
      {
        name: 'Yora Score',
        description:
          'A football app with live scores, match schedules, line-ups, statistics and news from teams and leagues around the world.',
        links: [
          { label: 'Website', href: 'https://www.yorascore.pro/' },
          {
            label: 'Google Play',
            href: 'https://play.google.com/store/apps/details?id=pro.yorascore.app',
          },
        ],
      },
    ],
  },
] as const;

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
  };
}
