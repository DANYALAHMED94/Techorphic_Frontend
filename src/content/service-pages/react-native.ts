import type { ServicePage } from './types';

export const reactNative: ServicePage = {
  slug: 'react-native-development',
  name: 'React Native Development',
  description:
    'iPhone and Android apps in React Native, for teams that already use React. See when it beats Flutter, what upgrades involve, and get an estimate.',
  intro:
    'We build iPhone and Android apps with React Native, so a team that knows React can understand and maintain them.',
  builds: {
    heading: 'What we can do with React Native',
    items: [
      {
        title: 'New apps',
        text: 'One codebase for iPhone and Android, with accounts, payments, chat and notifications.',
      },
      {
        title: 'An app beside your React website',
        text: 'Shared business rules and types, and the same backend, so both stay in step.',
      },
      {
        title: 'Upgrades',
        text: 'Moving an older app to a current version, including the libraries that hold it back.',
      },
      {
        title: 'Native parts',
        text: 'Connecting device features or a payment terminal kit that has no ready-made library.',
      },
    ],
  },
  fit: {
    heading: 'React Native or Flutter?',
    goodHeading: 'Choose React Native when',
    good: [
      'Your developers already write React or TypeScript.',
      'You have a React website and want to share logic with it.',
      'You want small fixes to reach users without waiting for a full store release, within the rules of each store.',
    ],
    otherHeading: 'Choose Flutter when',
    other: [
      'You are starting from nothing and have no React team.',
      'The design is highly custom and must look identical on every phone.',
      'The app has a lot of animation or custom drawing.',
    ],
  },
  guide: {
    heading: 'If you already have a React Native app',
    intro:
      'React Native changed its internals in recent years. From version 0.82, apps run only on what it calls the New Architecture, so older apps need a plan.',
    items: [
      {
        title: 'Check the version',
        text: 'The further behind you are, the more steps the upgrade takes. Several small jumps are safer than one large one.',
      },
      {
        title: 'Check the libraries',
        text: 'Most of the effort is here. Some older libraries were never updated and have to be replaced.',
      },
      {
        title: 'Check store deadlines',
        text: 'Google Play raises its Android version requirement each year, and Apple raises its own. An old React Native version can stop you from meeting them.',
      },
      {
        title: 'Consider Expo',
        text: 'Expo is a set of tools around React Native, and the React Native team recommends using a framework like it for new apps. It can make builds and upgrades simpler.',
      },
    ],
  },
  steps: [
    {
      title: 'Look at what exists',
      text: 'We review your website, backend and any current app, and see what can be shared.',
    },
    { title: 'Design', text: 'You see the screens for both platforms and click through them.' },
    {
      title: 'Build and test',
      text: 'You get regular test versions on your iPhone and Android phone.',
    },
    {
      title: 'Release',
      text: 'We prepare both store releases and agree how later updates will be sent.',
    },
  ],
  questions: {
    heading: 'Questions about React Native',
    items: [
      {
        title: 'How is it different from a website in an app?',
        text: 'React Native uses the phone’s own buttons, lists and text fields. The code is JavaScript or TypeScript, but what people touch is native.',
      },
      {
        title: 'How much code can we share with our website?',
        text: 'Business rules, data types and API calls can often be shared. Screens usually cannot, because a phone layout is different. Plan for shared logic, not shared design.',
      },
      {
        title: 'What decides the cost?',
        text: 'The features and the number of screens, as with any app. A ready backend lowers it. Old libraries in an existing app raise it, which is why we look at the code first.',
      },
      {
        title: 'Can our own developers take over?',
        text: 'Yes. If your team knows React, most of the code will be familiar. They will need to learn the store releases and the phone-specific parts.',
      },
    ],
  },
  related: [
    'cross-platform-app-development',
    'flutter-app-development',
    'react-nextjs-development',
  ],
  closing: {
    heading: 'Want an app your React team can run?',
    text: 'Tell us what you have today and what the app should do. We will reply with questions and an estimate.',
  },
};
