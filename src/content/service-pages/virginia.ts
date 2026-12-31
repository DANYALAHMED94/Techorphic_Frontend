import type { ServicePage } from './types';

// The one page for buyers in Virginia. It makes no statement about where the team or past clients
// are, so keep it that way. Do not copy it for other states or cities with only the name changed:
// Google treats near-identical regional pages as doorway pages.
export const virginia: ServicePage = {
  slug: 'software-development-virginia',
  name: 'Software Development for Virginia Businesses',
  description:
    'Websites, web apps and mobile apps for Virginia businesses, from design to launch. See our work, check the state privacy rules, and get an estimate.',
  intro:
    'We design and build websites, web apps and mobile apps for businesses in Virginia. You follow the project through video calls and working versions you can try yourself.',
  work: {
    heading: 'Work that shows what we can do',
    linkLabel: 'See our work',
    projects: [
      {
        key: 'owensboro',
        summary:
          'The Owensboro App brings one American city, Owensboro in Kentucky, together in one place. A Virginia city, chamber of commerce or local media company could use the same idea.',
      },
      { key: 'indie' },
    ],
    screenshots: 'owensboro',
  },
  builds: {
    heading: 'What we can build for you',
    items: [
      {
        title: 'City and community apps',
        text: 'Local events, business listings, reviews, groups and memberships, with an admin panel for your team.',
      },
      {
        title: 'Booking and scheduling',
        text: 'Customers pick a time or a room and pay. Your staff manage it all from a dashboard.',
      },
      {
        title: 'Customer portals',
        text: 'One place for your customers to sign in, see their documents and orders, and send requests.',
      },
      {
        title: 'Tools for your own team',
        text: 'Replace shared spreadsheets with a web app that fits how you approve, track and report work.',
      },
      {
        title: 'iPhone and Android apps',
        text: 'Both apps from one codebase, released on the App Store and Google Play under your own accounts.',
      },
      {
        title: 'Chatbots for your documents',
        text: 'Answers taken from your own help pages and policies, with a handover to a person when needed.',
      },
    ],
  },
  fit: {
    heading: 'Are we the right team for your project?',
    goodHeading: 'We are a good fit when',
    good: [
      'You are happy to meet by video call and test the product online as it is built.',
      'You want one team for the design, the app or website, the backend and the launch.',
      'You want the scope and the estimate agreed before you commit.',
    ],
    otherHeading: 'Another kind of supplier may suit you better when',
    other: [
      'You need people at your site every day, for example to install equipment or train staff in person.',
      'Your contract calls for staff with security clearances.',
      'An off-the-shelf product already does most of what you want.',
    ],
  },
  guide: {
    heading: 'Virginia privacy rules to plan for',
    intro:
      'If your product stores details about people in Virginia, two state laws are worth checking before the design starts. This is a short guide, not legal advice, so confirm your position with a lawyer.',
    items: [
      {
        title: 'Does the privacy act cover you?',
        text: 'The Virginia Consumer Data Protection Act covers businesses that handle the personal data of at least 100,000 consumers in a year. It also covers those that handle the data of at least 25,000 and earn more than half of their gross revenue from selling personal data. Some organizations, including nonprofits, are exempt.',
        source: {
          label: 'Code of Virginia § 59.1-576',
          href: 'https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/',
        },
      },
      {
        title: 'What people can ask for',
        text: 'Under that act, people can ask to see, correct, delete or get a copy of their data, and can opt out of targeted advertising and the sale of their data. The business has 45 days to respond, with one extension in some cases. An admin panel that can find, export and delete one person’s data makes this much easier.',
        source: {
          label: 'Code of Virginia § 59.1-577',
          href: 'https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-577/',
        },
      },
      {
        title: 'If data is stolen',
        text: 'A separate law can require you to tell the Attorney General and the people affected without unreasonable delay. It covers names held with details such as Social Security, driver’s license or card numbers, mainly when they were not encrypted. The safest plan is to store less and encrypt what you keep.',
        source: {
          label: 'Code of Virginia § 18.2-186.6',
          href: 'https://law.lis.virginia.gov/vacode/title18.2/chapter6/section18.2-186.6/',
        },
      },
    ],
  },
  steps: [
    {
      title: 'Talk',
      text: 'You tell us what you need on a 30-minute call or through the contact form. We reply with questions and an estimate.',
    },
    {
      title: 'Design',
      text: 'We agree the first version, then you click through the screens before we build.',
    },
    {
      title: 'Build and test',
      text: 'You try working versions on your own phone or computer and tell us what to change.',
    },
    {
      title: 'Launch and support',
      text: 'We put it live under your accounts, then fix and improve it after launch.',
    },
  ],
  questions: {
    heading: 'Questions from Virginia businesses',
    items: [
      {
        title: 'How will we work together?',
        text: 'By video call, with regular updates and working versions you can test. We agree call times and how to send updates at the start of the project.',
      },
      {
        title: 'What will it cost?',
        text: 'It depends on the number of screens, the types of user, and features such as payments or chat. The estimate is free. You can choose a fixed price when the scope is clear, or pay for time when it is likely to change.',
      },
      {
        title: 'Who owns the accounts and the app?',
        text: 'You do. App store and cloud accounts are in your name, so the product stays with you if you change teams.',
      },
      {
        title: 'Can you improve software we already have?',
        text: 'Yes. We review the code first, then tell you what can be kept, what is risky and what we would do next.',
      },
    ],
  },
  related: [
    'full-stack-development',
    'cross-platform-app-development',
    'ai-chatbot-development',
    'ecommerce-development',
  ],
  closing: {
    heading: 'Planning a project in Virginia?',
    text: 'Tell us what it should do and who will use it. We will reply with questions and an estimate.',
  },
};
