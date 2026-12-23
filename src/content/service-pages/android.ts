import type { ServicePage } from './types';

export const android: ServicePage = {
  slug: 'android-app-development',
  name: 'Android App Development',
  description:
    'Android app design, development and Google Play release, tested across screen sizes. See an Android app Techorphic has built and get an estimate.',
  intro:
    'We design and build Android apps that work across the wide range of phones your customers carry, and we handle the Google Play release.',
  work: {
    heading: 'Android apps we have built',
    linkLabel: 'See our Android work',
    projects: [
      {
        key: 'owensboro',
        summary:
          'A community app for the city of Owensboro, Kentucky. Residents find local events and businesses, join groups and message each other. It is on Google Play and the App Store.',
        highlights: [
          'Events guide and business listings with reviews',
          'Groups, direct messages and meetups',
          'Premium membership through in-app subscriptions',
          'Admin panel for moderation and content',
        ],
      },
    ],
    // From the founder's review in constants/reviews.ts.
    note: 'We also built the guest app for Hoyaal, a hotel booking platform, for Android and iOS. It takes Mobile Money and online payments, shows real-time availability, and has live chat with in-app voice calls. You can read the founder’s review further down this page.',
    screenshots: 'owensboro',
  },
  builds: {
    heading: 'What we can build for Android',
    items: [
      {
        title: 'Customer apps',
        text: 'Booking, community, content and membership apps that people find and install from Google Play.',
      },
      {
        title: 'Payments that suit your market',
        text: 'Cards, in-app subscriptions, or local methods such as Mobile Money where cards are less common.',
      },
      {
        title: 'Chat and calls',
        text: 'Messages, groups, notifications and in-app voice calls, so people do not have to leave your app.',
      },
      {
        title: 'Dashboards for your team',
        text: 'A web panel to manage users, bookings and content, with different access levels for different staff.',
      },
    ],
  },
  fit: {
    heading: 'Is Android the right place to start?',
    goodHeading: 'Start with Android when',
    good: [
      'Most of your customers use Android, which is common in South Asia, Africa and Latin America.',
      'The app is for staff, and you will buy the phones or tablets they use.',
      'Your app needs to run on a range of lower-cost devices.',
    ],
    otherHeading: 'Another route may be better when',
    other: [
      'Your audience is split between Android and iPhone. One shared codebase can serve both.',
      'Your early customers mostly use iPhones. Launch there first and add Android when they ask.',
      'People will use it once or twice a year. A good mobile website is easier for them than an install.',
    ],
  },
  guide: {
    heading: 'What makes Android different',
    intro:
      'An app that looks finished on one phone can still fail on another, and Google Play has its own rules. This is what we plan for.',
    items: [
      {
        title: 'Many screens and phones',
        text: 'Android runs on small phones, large phones, foldables and tablets from many makers. Layouts have to adapt, and testing has to cover more than the newest model.',
      },
      {
        title: 'Yearly updates',
        text: 'Google Play raises the Android version that apps must be built for each year. Since 31 August 2026, new apps and updates must target Android 16. An app that nobody maintains eventually stops being offered to people on newer phones.',
      },
      {
        title: 'Testing before launch',
        text: 'A new personal developer account must run a closed test with at least 12 people for 14 days in a row before the app can go public. Google asks this of personal accounts, so it is worth deciding early which type you will open.',
      },
      {
        title: 'Data and account deletion',
        text: 'You must declare what data the app collects. If people can create an account, they need a way to delete it, both in the app and on the web.',
      },
    ],
  },
  steps: [
    {
      title: 'Plan',
      text: 'We agree the first version, the markets you are launching in and the devices that matter there.',
    },
    {
      title: 'Design',
      text: 'You see the screens at several sizes and click through them before we build.',
    },
    {
      title: 'Build and test',
      text: 'You get working versions through a Google Play test link and try them on your own phone.',
    },
    {
      title: 'Release and maintain',
      text: 'We prepare the Google Play listing and release, then keep the app up to date with Google’s requirements.',
    },
  ],
  questions: {
    heading: 'Questions about Android apps',
    items: [
      {
        title: 'What affects the cost of an Android app?',
        text: 'Mostly the features: accounts, payments, chat, maps and an admin panel each add work. The range of devices you need to support adds testing time. Tell us what you have in mind and we will send an estimate with the scope behind it.',
      },
      {
        title: 'Can the same app run on iPhone later?',
        text: 'Yes, if we build it with a cross-platform tool such as Flutter. The Owensboro App runs on both from one codebase. Tell us at the start if iPhone is likely, because it affects that choice.',
      },
      {
        title: 'Our app was flagged for an old Android version. Can you fix it?',
        text: 'Yes. We check the code and the libraries it uses, move it to the version Google Play requires, and test it before you release the update.',
      },
      {
        title: 'Who owns the Google Play account?',
        text: 'You do. We work inside your developer account with the access you give us, so the listing and its reviews stay yours.',
      },
    ],
  },
  related: [
    'ios-app-development',
    'cross-platform-app-development',
    'flutter-app-development',
    'mobile-app-design',
  ],
  closing: {
    heading: 'Need an Android app?',
    text: 'Tell us who will use it and where they are. We will reply with questions and an estimate.',
  },
};
