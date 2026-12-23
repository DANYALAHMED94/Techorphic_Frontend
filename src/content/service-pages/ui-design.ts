import type { ServicePage } from './types';

export const uiDesign: ServicePage = {
  slug: 'ui-design',
  name: 'UI Design and Design Systems',
  description:
    'Interface design for websites, web apps and dashboards, with a design system that keeps every screen consistent. See what you get.',
  intro:
    'We design clear screens for websites and web apps, and turn them into a set of reusable parts so new pages stay consistent.',
  work: {
    heading: 'Designed and built by us',
    linkLabel: 'See our design work',
    projects: [
      {
        key: 'owensboro',
        summary:
          'We designed the iOS and Android apps for Owensboro, Kentucky, then built them. Events, business listings, groups, chat and games had to feel like parts of one product.',
        highlights: [
          'One visual style across very different features',
          'The same experience on iPhone and Android',
          'A web admin panel for the team behind it',
        ],
      },
    ],
    screenshots: 'owensboro',
  },
  builds: {
    heading: 'What we can design',
    items: [
      {
        title: 'Websites',
        text: 'Pages that explain what you do and lead people to the next step, on phone and desktop.',
      },
      {
        title: 'Dashboards and web apps',
        text: 'Tables, filters, forms and charts that stay readable with real data in them.',
      },
      {
        title: 'Design systems',
        text: 'Colours, text styles, buttons, forms and rules for using them, in design files and in code.',
      },
      {
        title: 'Refresh of an old product',
        text: 'A more modern and consistent look, introduced without confusing the people who use it now.',
      },
    ],
  },
  fit: {
    heading: 'Do you need a design system?',
    goodHeading: 'It helps when',
    good: [
      'Your product has several kinds of button and nobody knows which is correct.',
      'More than one team or supplier builds screens for you.',
      'You have more than one product and want them to look related.',
    ],
    otherHeading: 'A simple style guide will do when',
    other: [
      'You have one website with a handful of pages.',
      'The product is new and its direction may change.',
      'One designer and one developer do all the work and talk every day.',
    ],
  },
  guide: {
    heading: 'What goes into a design system',
    intro:
      'It is a small product of its own. It is useful only if designers and developers both use it, so we start with little and add what is needed.',
    items: [
      {
        title: 'Foundations',
        text: 'Colours, text sizes, spacing and icons, each with a name that is the same in the design files and the code.',
      },
      {
        title: 'Components',
        text: 'Buttons, fields, menus, tables and messages, including how each looks when focused, disabled, loading or wrong.',
      },
      {
        title: 'Accessibility',
        text: 'Contrast, keyboard use and labels solved once in the component, so every page gets them.',
      },
      {
        title: 'Rules and examples',
        text: 'When to use each part and when not to, shown with real screens.',
      },
      {
        title: 'An owner',
        text: 'Someone who decides what is added. Without that, old habits return within months.',
      },
    ],
  },
  steps: [
    {
      title: 'Collect',
      text: 'We gather your current screens, your brand and examples you like, and note what is inconsistent.',
    },
    {
      title: 'Set a direction',
      text: 'You compare two or three styles on one real screen and choose.',
    },
    {
      title: 'Design',
      text: 'We design the main screens, then draw the reusable parts out of them.',
    },
    {
      title: 'Hand over',
      text: 'Developers get files, measurements and rules, and we check the built pages against the design.',
    },
  ],
  questions: {
    heading: 'Questions about interface design',
    items: [
      {
        title: 'What is the difference between UI and UX?',
        text: 'UX is how the product works: the steps, the order and whether people reach their goal. UI is what they see and touch. Good screens cannot rescue confusing steps, so we look at both.',
      },
      {
        title: 'What affects the cost?',
        text: 'The number of different screen types, not the total number of pages. A design system adds work at the start and saves it on each later screen.',
      },
      {
        title: 'Which design tool do you use?',
        text: 'We can work in Figma, which most teams and developers can open. The files are yours at the end.',
      },
      {
        title: 'Can you design to our existing brand?',
        text: 'Yes. Brand colours sometimes lack the contrast needed for text on a screen. We then suggest shades that keep the look and can be read.',
      },
    ],
  },
  related: ['ux-research-prototyping', 'mobile-app-design', 'react-nextjs-development'],
  closing: {
    heading: 'Does your product look its best?',
    text: 'Send us a link or a few screens and tell us what bothers you. We will reply with questions and an estimate.',
  },
};
