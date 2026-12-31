import type { ServicePage } from './types';

export const fullStack: ServicePage = {
  slug: 'full-stack-development',
  name: 'Full-Stack Development',
  description:
    'One team for the design, website or app, backend, database and hosting. See a full product Techorphic has built and get an estimate.',
  intro:
    'We build the whole product: the screens people use, the backend behind them, the database, the admin tools and the hosting.',
  work: {
    heading: 'A full product we built',
    linkLabel: 'See a full product',
    projects: [
      {
        key: 'indie',
        summary:
          'A streaming business for independent film needs more than an app. We built the mobile app, the website, the producer and admin dashboard, and the backend that ties them together.',
        highlights: [
          'For viewers: a mobile app and website to rent and watch films',
          'For producers: a portal to submit films',
          'For admins: approvals, revenue reports and payout tracking',
          'Behind it all: payments, a database and automatic video conversion',
        ],
      },
    ],
    // From the founder's review in constants/reviews.ts.
    note: 'We also built the full booking platform for Hoyaal: the guest app, a dashboard for hotels and a separate dashboard for the company’s own staff. You can read the founder’s review further down this page.',
  },
  builds: {
    heading: 'What one project can include',
    items: [
      {
        title: 'The part customers see',
        text: 'A website, web app or mobile app, designed for the people who will use it.',
      },
      {
        title: 'The part your team uses',
        text: 'Dashboards for orders, bookings, content, approvals and reports.',
      },
      {
        title: 'The part nobody sees',
        text: 'The API, database, sign-in, payments and notifications that make the rest work.',
      },
      {
        title: 'The part that keeps it running',
        text: 'Hosting, deployment, backups and monitoring, plus fixes after launch.',
      },
    ],
  },
  fit: {
    heading: 'Do you need a full-stack team?',
    goodHeading: 'It helps when',
    good: [
      'You are starting a new product and have no technical team yet.',
      'Several kinds of people will use it, such as customers, partners and staff.',
      'You have had a designer, an app developer and a backend developer each waiting for the other.',
    ],
    otherHeading: 'You may need less when',
    other: [
      'Your backend already works and you only need a new website or app on top of it.',
      'You need one specialist for a short task inside your own team.',
      'An off-the-shelf product already does most of what you want.',
    ],
  },
  guide: {
    heading: 'Decisions to make before building',
    intro:
      'These choices are cheap to make on paper and expensive to change later. We work through them with you at the start.',
    items: [
      {
        title: 'Who can do what',
        text: 'List each type of user and what they may see, change and approve. This shapes the database and every screen.',
      },
      {
        title: 'Website, app or both',
        text: 'A web app reaches everyone through a link. A mobile app suits something people use often, or that needs notifications, the camera or location.',
      },
      {
        title: 'How money moves',
        text: 'One-off payments, subscriptions, and paying out to sellers or partners each need different work. Refunds need a plan too.',
      },
      {
        title: 'What to connect',
        text: 'Accounting, email, maps or a system you already run. Each connection depends on what the other side allows, so we check early.',
      },
      {
        title: 'What can wait',
        text: 'A first version should do one job well. Reports, extra roles and automation can often follow once people are using it.',
      },
    ],
  },
  steps: [
    {
      title: 'Map',
      text: 'We list the users, their tasks and the data involved, then agree the first version.',
    },
    {
      title: 'Design',
      text: 'You click through the main journeys for each type of user before we build.',
    },
    {
      title: 'Build in slices',
      text: 'We finish one working journey at a time, from screen to database, so you can try it early.',
    },
    {
      title: 'Launch and improve',
      text: 'We put it live, watch how it behaves and plan the next version from what users do.',
    },
  ],
  questions: {
    heading: 'Questions about full-stack projects',
    items: [
      {
        title: 'What drives the cost of a full product?',
        text: 'The number of user types matters most, because each needs its own screens and rules. Payments, video, live chat and connections to other systems also add work. We can price a first version separately from later ones.',
      },
      {
        title: 'Which technologies do you use?',
        text: 'It depends on the product. Indie Films R Us uses Flutter, Next.js, Node.js and MongoDB. The Owensboro App uses Flutter and Firebase. We explain the choice before we start.',
      },
      {
        title: 'Can you take over a half-finished product?',
        text: 'Yes. We can join at any stage. We review the code first and tell you what can be kept, what is risky and what we would do next.',
      },
      {
        title: 'Can our own developers work on it later?',
        text: 'Yes. We use widely known tools for that reason, so another team can read the code and carry on.',
      },
    ],
  },
  related: [
    'react-nextjs-development',
    'ecommerce-development',
    'cross-platform-app-development',
    'aws-integration',
    'software-development-virginia',
  ],
  closing: {
    heading: 'Have a product to build?',
    text: 'Tell us who will use it and what each of them needs to do. We will reply with questions and an estimate.',
  },
};
