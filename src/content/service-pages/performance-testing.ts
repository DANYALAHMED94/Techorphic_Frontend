import type { ServicePage } from './types';

export const performanceTesting: ServicePage = {
  slug: 'performance-testing',
  name: 'Performance Testing',
  description:
    'Find out why your site is slow and how many visitors it can take. Load tests, page speed checks and clear fixes, with real numbers.',
  intro:
    'We measure how fast your website or app is and how many people it can handle, then find what slows it down.',
  builds: {
    heading: 'What we can test',
    items: [
      {
        title: 'Page speed',
        text: 'How long your pages take on a normal phone and connection, and what causes the wait.',
      },
      {
        title: 'Load',
        text: 'What happens at your busiest expected hour, with people browsing, searching and paying.',
      },
      {
        title: 'Breaking point',
        text: 'How far you can go before errors start, and whether the system recovers by itself.',
      },
      {
        title: 'Databases and APIs',
        text: 'The slow queries and calls that hold up everything else.',
      },
    ],
  },
  fit: {
    heading: 'When should you test?',
    goodHeading: 'Test before',
    good: [
      'A sale, launch, ticket release or television mention.',
      'Moving to new hosting or changing the database.',
      'A contract that promises a certain speed or number of users.',
    ],
    otherHeading: 'You may not need a load test when',
    other: [
      'The site is slow with one visitor. Fix that first.',
      'You have a few hundred visitors a day and no peak in sight.',
      'Your store runs on Shopify or a similar platform, which handles the load for you.',
    ],
  },
  guide: {
    heading: 'Numbers worth knowing',
    intro:
      'Google publishes three measures of how a page feels to a visitor, called Core Web Vitals. These are its limits for a good result, met by at least three out of four visits.',
    items: [
      {
        title: 'Main content appears',
        text: 'Within 2.5 seconds. Google calls this Largest Contentful Paint. Large images and slow servers are common causes of a poor score.',
      },
      {
        title: 'The page responds to a tap',
        text: 'Within 200 milliseconds. This is Interaction to Next Paint. Heavy scripts are the usual cause.',
      },
      {
        title: 'Nothing jumps around',
        text: 'A layout shift score of 0.1 or less. Images without a set size and late adverts push content down.',
      },
      {
        title: 'Your own limits',
        text: 'For load, we agree them with you. For example, how many people pay at the same time and how long they should wait.',
      },
    ],
  },
  steps: [
    {
      title: 'Set a target',
      text: 'We use your analytics to work out a realistic peak and agree what is acceptable.',
    },
    {
      title: 'Prepare safely',
      text: 'We test a copy of the system where we can. If it has to be the live one, we choose a quiet hour and tell your hosting provider.',
    },
    {
      title: 'Test and trace',
      text: 'We raise the number of visitors step by step and find the first thing that gives way.',
    },
    {
      title: 'Fix and repeat',
      text: 'We fix the biggest cause, run the same test again and show you both results.',
    },
  ],
  questions: {
    heading: 'Questions about performance testing',
    items: [
      {
        title: 'Will a faster site rank higher on Google?',
        text: 'Page experience is one of many signals, and useful content matters more. The stronger reason is people: visitors leave slow pages.',
      },
      {
        title: 'Can we just buy a bigger server?',
        text: 'Sometimes that is the cheapest answer. If the cause is one slow database query, a bigger server only delays the problem. The test tells you which it is.',
      },
      {
        title: 'Could a load test break our site?',
        text: 'It can, since that is how you find the limit. It is why we use a copy or a quiet hour, start low and can stop at once. We only test systems you own or have permission to test.',
      },
      {
        title: 'What does it cost?',
        text: 'A page speed review is a small job. A load test takes longer, because we have to imitate real visitors and prepare test data. Fixes are estimated once we know the cause.',
      },
    ],
  },
  related: ['qa-testing', 'security-testing', 'cloud-infrastructure-monitoring'],
  closing: {
    heading: 'Expecting a busy day?',
    text: 'Tell us the date and how many people you expect. We will reply with questions and an estimate.',
  },
};
