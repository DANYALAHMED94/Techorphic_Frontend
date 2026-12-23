import type { ServicePage } from './types';

// Every capability listed here comes from an app Techorphic has already shipped
// (see constants/projects.ts).
export const flutter: ServicePage = {
  slug: 'flutter-app-development',
  name: 'Flutter App Development',
  description:
    'iOS and Android apps from one Flutter codebase, with the backend and admin panel behind them. See Flutter apps Techorphic has built and get an estimate.',
  intro:
    'We design and build iOS and Android apps from one Flutter codebase, along with the backend and admin panel that keep them running.',
  work: {
    heading: 'Flutter apps we have built',
    linkLabel: 'See apps we have built',
    // The Owensboro App first: it is on both app stores and has a client review below.
    projects: [{ key: 'owensboro' }, { key: 'indie' }],
    screenshots: 'owensboro',
  },
  builds: {
    heading: 'What we build with Flutter',
    items: [
      {
        title: 'iOS and Android apps',
        text: 'One Flutter codebase for both, so new features reach iPhone and Android users together.',
      },
      {
        title: 'Backend and APIs',
        text: 'Accounts, data, notifications and integrations, built on Firebase or Node.js.',
      },
      {
        title: 'Admin panels',
        text: 'A web dashboard where your team manages users, content and approvals without a developer.',
      },
      {
        title: 'Payments and subscriptions',
        text: 'Premium memberships, one-off purchases and rentals, through in-app purchase or Stripe.',
      },
      {
        title: 'Chat and community',
        text: 'Direct messages, group chats, events and member profiles that update in real time.',
      },
      {
        title: 'Video streaming',
        text: 'Uploads, automatic conversion and smooth playback, from short clips to full-length films.',
      },
    ],
  },
  fit: {
    heading: 'Is Flutter right for your app?',
    goodHeading: 'It is a good fit when',
    good: [
      'You need iPhone and Android apps and want to build and maintain them once.',
      'You are launching a first version and want to change it quickly after feedback.',
      'Your app is mostly accounts, content, bookings, chat, payments or video.',
      'You want the same design on every device.',
    ],
    otherHeading: 'Something else may suit you better when',
    other: [
      'You only need one platform, and the app depends on its newest system features.',
      'You are building a heavy 3D game or advanced augmented reality.',
      'A mobile-friendly website would do the job. If so, we will tell you.',
    ],
  },
  steps: [
    {
      title: 'Plan',
      text: 'We agree who the app is for, what the first version includes and what can wait.',
    },
    {
      title: 'Design',
      text: 'You see the screens and click through them before we build.',
    },
    {
      title: 'Build and test',
      text: 'You try working versions on your own phone as features are finished.',
    },
    {
      title: 'Launch and support',
      text: 'We prepare the App Store and Google Play releases, then fix and improve the app after launch.',
    },
  ],
  questions: {
    heading: 'Questions about Flutter apps',
    items: [
      {
        title: 'How much does a Flutter app cost?',
        text: 'It depends on the number of screens, whether you need a backend and admin panel, and features such as payments, chat or video. Tell us what you want to build and we will send an estimate with the scope behind it.',
      },
      {
        title: 'Is a Flutter app a real app or a website in a wrapper?',
        text: 'It is a real app. Flutter compiles to native code on iOS and Android, installs from the app stores and can use the camera, location, Bluetooth and notifications.',
      },
      {
        title: 'Can you work on an app we already have?',
        text: 'Yes. We can join at any stage. If your current app is native iOS or Android, Flutter screens can also be added to it one at a time, so you do not have to start again.',
      },
      {
        title: 'What do we need to publish on the app stores?',
        text: 'You need your own Apple and Google developer accounts, so the app belongs to you. Allow extra time if you use a new personal Google Play account: Google asks for a test with at least 12 people over 14 days before the app can go public.',
      },
    ],
  },
  related: ['cross-platform-app-development', 'ios-app-development', 'android-app-development'],
  closing: {
    heading: 'Have an app in mind?',
    text: 'Tell us what it should do and when you want to launch. We will reply with questions and an estimate.',
  },
};
