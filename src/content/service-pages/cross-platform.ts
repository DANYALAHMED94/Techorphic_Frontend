import type { ServicePage } from './types';

export const crossPlatform: ServicePage = {
  slug: 'cross-platform-app-development',
  name: 'Cross-Platform App Development',
  description:
    'One app for iPhone and Android. Compare Flutter, React Native and native development, see apps Techorphic has built, and get an estimate.',
  intro:
    'Reach iPhone and Android users with one app instead of two. We help you choose the right technology, then design, build and launch it.',
  work: {
    heading: 'One codebase, more than one platform',
    linkLabel: 'See what we have built',
    projects: [
      {
        key: 'owensboro',
        summary:
          'One Flutter codebase serves both iPhone and Android. Residents get the same events, groups and chats on either phone, and the team runs the community from one admin panel.',
        highlights: [
          'Live on the App Store and Google Play',
          'Premium membership through in-app subscriptions',
          'One backend, on Firebase, for the apps and the admin panel',
        ],
      },
      {
        key: 'indie',
        summary:
          'A film streaming service with a mobile app and a website. We built both, along with the dashboard and the backend that processes and streams the video.',
        highlights: [
          'Flutter mobile app and Next.js website',
          'In-app purchase on iOS and Stripe for card payments',
          'One dashboard for producers and admins',
        ],
      },
    ],
  },
  builds: {
    heading: 'What one codebase saves you',
    items: [
      {
        title: 'Building twice',
        text: 'Most of the screens and logic are written once. Some work is still separate, such as store listings, payments and device testing.',
      },
      {
        title: 'Fixing twice',
        text: 'A bug fixed in shared code is fixed on both platforms, and new features can be released together.',
      },
      {
        title: 'Explaining twice',
        text: 'One team works on one plan, so the two apps do not slowly drift apart.',
      },
    ],
  },
  fit: {
    heading: 'When is one shared app the right choice?',
    goodHeading: 'Choose cross-platform when',
    good: [
      'You need both platforms and have one budget.',
      'Your app is built around accounts, content, bookings, chat or payments.',
      'You want to learn from users quickly and change the app often.',
    ],
    otherHeading: 'Choose separate native apps when',
    other: [
      'The app does heavy work on the device, such as advanced 3D or augmented reality.',
      'You need each new iOS or Android feature as soon as it is released.',
      'You already have native apps and a team that maintains them well.',
    ],
  },
  guide: {
    heading: 'Flutter, React Native or native?',
    intro:
      'All three can produce a good app. The better choice depends on your team, your existing code and what the app has to do.',
    items: [
      {
        title: 'Flutter',
        text: 'Made by Google and written in Dart. It draws its own screens, so the app looks the same on every phone. We suggest it for most new apps with a custom design. Both projects on this page use it.',
      },
      {
        title: 'React Native',
        text: 'Started by Meta and written in JavaScript or TypeScript. It uses each phone’s own interface elements. It suits companies that already have React developers or a React website, because skills and some code can be shared.',
      },
      {
        title: 'Native',
        text: 'Two apps, usually in Swift for iPhone and Kotlin for Android. It gives the most direct access to each device. It also means two codebases to build, test and maintain.',
      },
      {
        title: 'A web app',
        text: 'It runs in the browser on any device, with no install and no store review. It can be enough for a first version, or for a tool people use only now and then.',
      },
    ],
  },
  steps: [
    {
      title: 'Choose',
      text: 'We look at your features, your budget and any existing code, then recommend a technology and explain why.',
    },
    {
      title: 'Design',
      text: 'One design for both platforms, adjusted where iPhone and Android users expect different things.',
    },
    {
      title: 'Build and test',
      text: 'You try the same version on iPhone and Android as features are finished.',
    },
    {
      title: 'Launch on both',
      text: 'We prepare both store releases together. Apple and Google review them separately, so the dates can differ.',
    },
  ],
  questions: {
    heading: 'Questions about cross-platform apps',
    items: [
      {
        title: 'Is it half the price of two apps?',
        text: 'No. It costs less than building two native apps, but design, backend, testing and store releases still have to be done. We show what is shared and what is not in the estimate.',
      },
      {
        title: 'Will users notice?',
        text: 'Not if it is built well. Problems usually come from ignoring platform habits, such as how the back button works on Android, so we test on both.',
      },
      {
        title: 'Can we move our existing apps to one codebase?',
        text: 'Often, yes. It can be done one screen at a time, so your current apps stay in the stores while the work goes on. We look at the code first to see whether it is worth it.',
      },
      {
        title: 'Can the app share code with our website?',
        text: 'With React Native and a React website, some logic can be shared. With any choice, the app and website can use the same backend.',
      },
    ],
  },
  related: [
    'flutter-app-development',
    'react-native-development',
    'ios-app-development',
    'android-app-development',
    'react-nextjs-development',
  ],
  closing: {
    heading: 'Not sure which route to take?',
    text: 'Tell us what the app should do and what you have already. We will recommend an approach and send an estimate.',
  },
};
