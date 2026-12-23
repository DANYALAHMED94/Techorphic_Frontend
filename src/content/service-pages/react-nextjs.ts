import type { ServicePage } from './types';

export const reactNextjs: ServicePage = {
  slug: 'react-nextjs-development',
  name: 'React and Next.js Development',
  description:
    'Websites, dashboards and web apps built with React and Next.js, with the backend behind them. See what Techorphic has built and get an estimate.',
  intro:
    'We build websites, dashboards and web apps with React and Next.js, from public pages that need to be found on Google to the tools your team uses every day.',
  work: {
    heading: 'What we have built with Next.js',
    linkLabel: 'See what we have built',
    projects: [
      {
        key: 'indie',
        summary:
          'The website for a film streaming platform, plus the dashboard where producers upload films and admins approve them.',
        highlights: [
          'Public website where viewers find and watch films',
          'Producer portal with review and approval steps',
          'Revenue reports and producer payout tracking',
          'Card payments through Stripe',
        ],
      },
      {
        key: 'owensboro',
        summary:
          'The admin panel behind a city community app. The team uses it to run the community day to day.',
        highlights: [
          'Moderation tools',
          'Content management for the app',
          'Backend on Firebase, alongside the iOS and Android apps',
        ],
      },
    ],
    note: 'The website you are reading is built with Next.js too.',
  },
  builds: {
    heading: 'What we use React and Next.js for',
    items: [
      {
        title: 'Company websites',
        text: 'Pages that load quickly, work on phones and can be edited by your team through a content system.',
      },
      {
        title: 'Dashboards and admin panels',
        text: 'Tables, filters, reports and approvals, with access set by role.',
      },
      {
        title: 'Customer portals',
        text: 'Places for customers to sign in, manage their account, pay and see their history.',
      },
      {
        title: 'Streaming and content sites',
        text: 'Catalogues with search, member accounts, paid content and video.',
      },
      {
        title: 'APIs and backend',
        text: 'The server side in Node.js, connected to your database, payment provider and other tools.',
      },
      {
        title: 'Work on existing apps',
        text: 'New features, fixes and upgrades for a React or Next.js app you already have.',
      },
    ],
  },
  fit: {
    heading: 'Is this the right choice for your project?',
    goodHeading: 'React and Next.js work well when',
    good: [
      'Your site has public pages for Google and signed-in areas for customers.',
      'People will do things on the site, not only read it: search, book, pay or upload.',
      'You expect the product to keep growing after launch.',
      'You want a common technology that other developers can take over.',
    ],
    otherHeading: 'Something simpler may be enough when',
    other: [
      'You need a few pages that rarely change. A website builder may cost you less.',
      'You want a standard online shop. A platform such as Shopify can be quicker to launch.',
      'Your team already runs a site on another system that works. Improving it may be cheaper than a rebuild.',
    ],
  },
  guide: {
    heading: 'React alone, or with Next.js?',
    intro:
      'React builds the interface. Next.js is a framework on top of React that adds page addresses, server rendering and other things a full website needs.',
    items: [
      {
        title: 'Public pages',
        text: 'Next.js. It can send finished pages from the server, so visitors and search engines get the content straight away.',
      },
      {
        title: 'Internal tools behind a login',
        text: 'Either works. Search engines never see these pages, so React on its own can be simpler.',
      },
      {
        title: 'A public site and an app together',
        text: 'Next.js. One project can hold both, with one design and one login.',
      },
      {
        title: 'An existing React app',
        text: 'Keep it unless there is a reason to move, such as public pages that are not showing up on Google. It can then be moved to Next.js in stages.',
      },
    ],
  },
  steps: [
    {
      title: 'Plan',
      text: 'We agree the pages, who signs in, what each person can do and which systems it connects to.',
    },
    {
      title: 'Design',
      text: 'You see wireframes, then finished screens for desktop and phone.',
    },
    {
      title: 'Build and test',
      text: 'You follow progress on a private preview link in your browser.',
    },
    {
      title: 'Launch and support',
      text: 'We set up hosting, your domain and redirects from old pages, then fix and improve it after launch.',
    },
  ],
  questions: {
    heading: 'Questions about React and Next.js projects',
    items: [
      {
        title: 'What does a Next.js website or web app cost?',
        text: 'A company website costs far less than a portal with accounts, payments and reports. The number of page types, user roles and connected systems makes the biggest difference. Tell us what you need and we will send an estimate with the scope behind it.',
      },
      {
        title: 'Will it rank on Google?',
        text: 'Next.js gives search engines pages they can read easily, which removes one common problem with JavaScript sites. Ranking still depends on useful content, your competition and links from other sites, so nobody can promise a position.',
      },
      {
        title: 'Will we lose our rankings if we rebuild our site?',
        text: 'A rebuild carries some risk. We reduce it by keeping page addresses where possible, redirecting the ones that change, and carrying over titles and content that already work.',
      },
      {
        title: 'Can our team edit the text without a developer?',
        text: 'Yes. We can connect a content system so your team can change text and images, and publish blog posts.',
      },
    ],
  },
  related: ['full-stack-development', 'cross-platform-app-development', 'aws-integration'],
  closing: {
    heading: 'Planning a website or web app?',
    text: 'Tell us who will use it and what they need to do. We will reply with questions and an estimate.',
  },
};
