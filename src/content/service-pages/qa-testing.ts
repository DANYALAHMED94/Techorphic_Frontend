import type { ServicePage } from './types';

export const qaTesting: ServicePage = {
  slug: 'qa-testing',
  name: 'Manual and Automated Testing',
  description:
    'Software testing for websites and apps: people looking for problems, and automatic tests that catch old ones coming back. See what to automate.',
  intro:
    'We test websites and apps by hand to find problems, and write automatic tests so the same problems do not come back.',
  builds: {
    heading: 'What we can test',
    items: [
      {
        title: 'New features',
        text: 'Checked against what was agreed, and with the strange things real people do.',
      },
      {
        title: 'Phones and browsers',
        text: 'The combinations your visitors use, taken from your own analytics where possible.',
      },
      {
        title: 'The journeys that earn money',
        text: 'Sign-up, booking and payment tested automatically on each release.',
      },
      {
        title: 'APIs',
        text: 'The connections behind the screens, including what happens when another system does not answer.',
      },
    ],
  },
  fit: {
    heading: 'When does outside testing help?',
    goodHeading: 'Bring in testers when',
    good: [
      'Your developers test their own work and customers still find the faults.',
      'A large release is coming and you have one chance to make an impression.',
      'You take over software and need to know what state it is in.',
    ],
    otherHeading: 'Look elsewhere first when',
    other: [
      'Nobody has time to fix what is found. A longer list will not help.',
      'What the software should do is unclear. Settle that before testing it.',
      'The product is a throwaway trial.',
    ],
  },
  guide: {
    heading: 'Test by hand or automatically?',
    intro:
      'You need both. Automatic tests repeat what is known, and people notice what nobody thought of.',
    items: [
      {
        title: 'By hand: new features',
        text: 'They still change every week. Automating them now means rewriting the tests each time.',
      },
      {
        title: 'By hand: look and feel',
        text: 'A person sees that a page is confusing or ugly. An automatic test only sees that a button exists.',
      },
      {
        title: 'Automatic: the main journeys',
        text: 'Login, search, checkout. They change rarely, and a failure is expensive.',
      },
      {
        title: 'Automatic: calculations',
        text: 'Prices, taxes and dates have many combinations, and a computer checks them in seconds.',
      },
      {
        title: 'Automatic: old faults',
        text: 'Each serious fault gets a test when it is fixed, so it cannot return unnoticed.',
      },
    ],
  },
  steps: [
    {
      title: 'Find the risks',
      text: 'We ask what would cost you the most if it failed, and start there.',
    },
    {
      title: 'Explore',
      text: 'A tester uses the product freely and reports what they find, with steps and screenshots.',
    },
    {
      title: 'Automate',
      text: 'We write tests for the key journeys and run them on every change.',
    },
    {
      title: 'Keep it healthy',
      text: 'We fix or remove tests that fail for no reason, so that people keep trusting them.',
    },
  ],
  questions: {
    heading: 'Questions about software testing',
    items: [
      {
        title: 'Can you promise there will be no bugs?',
        text: 'No, and nobody can. Testing lowers the chance of serious ones and tells you what is left, so you can decide whether to release.',
      },
      {
        title: 'How much should we automate?',
        text: 'Start with five to ten journeys that must never break. A small set that people trust is better than hundreds that fail at random.',
      },
      {
        title: 'Which tools do you use?',
        text: 'It depends on your software. Playwright suits websites, and mobile apps have their own tools. We prefer ones your developers can maintain without us.',
      },
      {
        title: 'What does testing cost?',
        text: 'A one-time check of a release is priced by its size. Automatic tests take more at the start, and need some care as the product changes. We can start with one week of exploring and decide from there.',
      },
    ],
  },
  related: ['performance-testing', 'security-testing', 'ci-cd-setup'],
  closing: {
    heading: 'Release coming up?',
    text: 'Tell us what it does and what worries you most. We will reply with questions and an estimate.',
  },
};
