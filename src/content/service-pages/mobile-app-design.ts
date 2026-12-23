import type { ServicePage } from './types';

export const mobileAppDesign: ServicePage = {
  slug: 'mobile-app-design',
  name: 'Mobile App Design',
  description:
    'App screens designed for iPhone and Android, from first wireframes to a prototype you can click through. See an app Techorphic designed and get an estimate.',
  intro:
    'We design mobile apps you can click through on your phone before anyone writes code, so changes are quick and cheap to make.',
  work: {
    heading: 'An app we designed and built',
    linkLabel: 'See an app we designed',
    projects: [
      {
        key: 'owensboro',
        summary:
          'The Owensboro App puts events, business reviews, groups, chat and games in one place. We designed the iOS and Android apps, then built them.',
        highlights: [
          'Events and local businesses for people who want to browse',
          'Groups, chats and meetups for people who want to join in',
          'A leaderboard and challenges that give people a reason to return',
        ],
      },
    ],
    screenshots: 'owensboro',
  },
  builds: {
    heading: 'What you can get',
    items: [
      {
        title: 'Wireframes',
        text: 'Plain layouts that settle what goes on each screen before colour and style.',
      },
      {
        title: 'Clickable prototype',
        text: 'A version you can tap through on your phone and show to users or investors.',
      },
      {
        title: 'Finished screens',
        text: 'Final designs for every screen, including empty, loading and error states.',
      },
      {
        title: 'Files for developers',
        text: 'Colours, text styles, icons and components, organised for our team or yours.',
      },
    ],
  },
  fit: {
    heading: 'When does design come first?',
    goodHeading: 'Start with design when',
    good: [
      'You have an idea and need to see it before you commit to building it.',
      'You want to show investors or partners something they can try.',
      'People leave your current app partway through signing up or paying.',
    ],
    otherHeading: 'You may not need it when',
    other: [
      'You are testing whether anyone wants the idea. A simple page and a few conversations can answer that.',
      'The app is a small internal tool. Standard components may be enough.',
      'Your app is slow or crashes. That is an engineering problem, and new screens will not fix it.',
    ],
  },
  guide: {
    heading: 'What we check on every screen',
    intro:
      'A design can look good in a presentation and still be hard to use on a bus with one hand. These checks happen before the build.',
    items: [
      {
        title: 'One main action',
        text: 'Each screen makes the next step obvious. If two buttons compete, one of them moves.',
      },
      {
        title: 'Reach and size',
        text: 'Buttons are large enough to tap and placed where a thumb can reach them.',
      },
      {
        title: 'Platform habits',
        text: 'iPhone and Android users expect different things from back buttons, menus and date pickers. We keep the brand the same and respect those habits.',
      },
      {
        title: 'Readable for everyone',
        text: 'Text has enough contrast and still fits when someone uses a larger font size.',
      },
      {
        title: 'Real content',
        text: 'We test with long names, missing photos and empty lists, because that is what real users have.',
      },
    ],
  },
  steps: [
    {
      title: 'Understand',
      text: 'We agree who the app is for and the few things they must be able to do.',
    },
    {
      title: 'Wireframe',
      text: 'We sketch the main journeys and change them with you until they make sense.',
    },
    {
      title: 'Design',
      text: 'We apply your brand to a few key screens first, then to the rest once you agree the style.',
    },
    {
      title: 'Prototype and hand over',
      text: 'You try it on your phone. Then our team builds it, or yours receives the files.',
    },
  ],
  questions: {
    heading: 'Questions about app design',
    items: [
      {
        title: 'What affects the cost of app design?',
        text: 'The number of different screens and types of user, and whether you already have a brand to follow. Tell us what the app does and we will estimate the design on its own or together with the build.',
      },
      {
        title: 'Can you design it without building it?',
        text: 'Yes. You receive the design files and the prototype, ready for your own developers.',
      },
      {
        title: 'Do iPhone and Android need separate designs?',
        text: 'Usually one design with a few differences. Fully separate designs are rarely worth the extra cost.',
      },
      {
        title: 'Can you redesign our existing app?',
        text: 'Yes. We start with where people get stuck and fix those screens first, so regular users do not have to relearn everything at once.',
      },
    ],
  },
  related: [
    'ux-research-prototyping',
    'ios-app-development',
    'android-app-development',
    'cross-platform-app-development',
  ],
  closing: {
    heading: 'Want to see your app before you build it?',
    text: 'Tell us the idea and who it is for. We will reply with questions and an estimate.',
  },
};
