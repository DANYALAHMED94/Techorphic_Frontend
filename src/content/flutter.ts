// Copy for the Flutter page. Every capability listed here comes from an app Techorphic has
// already shipped (see constants/projects.ts). Keep prices, team size and results out until
// they are confirmed.

type Item = { title: string; text: string };

export const FLUTTER_BUILDS: Item[] = [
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
];

export const FLUTTER_FITS = [
  'You need iPhone and Android apps and want to build and maintain them once.',
  'You are launching a first version and want to change it quickly after feedback.',
  'Your app is mostly accounts, content, bookings, chat, payments or video.',
  'You want the same design on every device.',
];

export const FLUTTER_DOES_NOT_FIT = [
  'You only need one platform, and the app depends on its newest system features.',
  'You are building a heavy 3D game or advanced augmented reality.',
  'A mobile-friendly website would do the job. If so, we will tell you.',
];

export const FLUTTER_STEPS: Item[] = [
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
];

export const FLUTTER_QUESTIONS: Item[] = [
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
];
