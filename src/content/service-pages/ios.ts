import type { ServicePage } from './types';

export const ios: ServicePage = {
  slug: 'ios-app-development',
  name: 'iOS App Development',
  description:
    'iPhone app design, development and App Store release, with the backend behind it. See apps Techorphic has built for the App Store and get an estimate.',
  intro:
    'We design and build iPhone apps, connect them to the backend they need, and take them through App Store review.',
  work: {
    heading: 'Our apps on the App Store',
    linkLabel: 'See our App Store apps',
    projects: [
      {
        key: 'indie',
        summary:
          'A streaming app for independent film. Viewers browse, rent and watch on their iPhone, and rentals are paid for with Apple’s in-app purchase.',
        highlights: [
          'Film rentals and bundles through in-app purchase',
          'Video converted automatically for smooth playback',
          'A website, producer portal and admin dashboard behind the app',
        ],
      },
      {
        key: 'owensboro',
        summary:
          'A community app for the city of Owensboro, Kentucky, with local events, business reviews, groups and chat. Premium membership is sold as an App Store subscription.',
        highlights: [
          'Premium membership through in-app subscriptions',
          'Direct messages, groups and meetups',
          'Moderation from a web admin panel',
        ],
      },
    ],
    screenshots: 'indie',
  },
  builds: {
    heading: 'What we can build for iPhone',
    items: [
      {
        title: 'New iPhone apps',
        text: 'From the first sketch to the App Store listing, including design, development and testing.',
      },
      {
        title: 'Subscriptions and purchases',
        text: 'Memberships, rentals and one-off purchases set up with Apple’s in-app purchase, including restoring them on a new phone.',
      },
      {
        title: 'The backend',
        text: 'Accounts, data, notifications and an admin panel, so your team can run the app after launch.',
      },
    ],
  },
  fit: {
    heading: 'Should you start with iPhone?',
    goodHeading: 'Starting with iPhone makes sense when',
    good: [
      'Most of the people you want to reach already use an iPhone.',
      'You want to test one version with real users before paying for two.',
      'Your app depends on something only Apple devices offer, such as Apple Watch.',
    ],
    otherHeading: 'Consider both platforms from day one when',
    other: [
      'Your users are split between iPhone and Android, as with a local community or a customer app.',
      'People need to invite each other, and half of them could not join.',
      'You expect to add Android within a few months. Sharing one codebase is usually cheaper than building twice.',
    ],
  },
  guide: {
    heading: 'What Apple checks before your app goes live',
    intro:
      'Apple reviews every app before it reaches the App Store. These rules affect the design, so we plan for them at the start instead of fixing them after a rejection.',
    items: [
      {
        title: 'How you charge',
        text: 'Digital content and features, such as subscriptions, must be offered through Apple’s in-app purchase. In the United States store, apps may also link to other ways to pay. Physical goods and services used outside the app must be paid for another way, such as by card or Apple Pay.',
      },
      {
        title: 'Account deletion',
        text: 'If people can create an account in the app, they must be able to delete it there too.',
      },
      {
        title: 'Signing in',
        text: 'If you offer Google or Facebook login, you also need an equivalent option that limits data collection and lets people hide their email address. Sign in with Apple is the usual choice.',
      },
      {
        title: 'More than a website',
        text: 'Apple can reject an app that only repackages a website. It has to be useful as an app.',
      },
      {
        title: 'Privacy details',
        text: 'You must declare what data the app collects, including data collected by third-party tools inside it. This appears on your App Store page.',
      },
    ],
  },
  steps: [
    {
      title: 'Plan',
      text: 'We agree what the first version includes, how it earns money and which Apple rules apply.',
    },
    {
      title: 'Design',
      text: 'You see the screens at iPhone size and click through them before we build.',
    },
    {
      title: 'Build and test',
      text: 'You install working versions on your own iPhone through TestFlight, Apple’s testing app.',
    },
    {
      title: 'Review and release',
      text: 'We prepare the listing, submit the app and deal with Apple’s questions, then support it after launch.',
    },
  ],
  questions: {
    heading: 'Questions about iPhone apps',
    items: [
      {
        title: 'How much does an iPhone app cost?',
        text: 'The main things that change the cost are the number of screens, whether the app needs accounts and a backend, and features such as payments, chat or video. Send us your idea and we will reply with an estimate and the scope behind it.',
      },
      {
        title: 'Do you use Swift or Flutter?',
        text: 'Both apps on this page are built with Flutter, which compiles to native code and lets the same work serve Android later. If your app needs something Flutter handles poorly, we will say so before any work starts.',
      },
      {
        title: 'Whose Apple account is used?',
        text: 'Yours. You join the Apple Developer Program, which has a yearly fee, and give us access. The app, its reviews and its income stay with you.',
      },
      {
        title: 'Can you update an app we already have?',
        text: 'Yes, we can join at any stage. We start by looking at the code and your App Store account, then tell you what is worth keeping.',
      },
    ],
  },
  related: [
    'android-app-development',
    'cross-platform-app-development',
    'flutter-app-development',
    'mobile-app-design',
  ],
  closing: {
    heading: 'Planning an iPhone app?',
    text: 'Tell us what it should do and who it is for. We will reply with questions and an estimate.',
  },
};
