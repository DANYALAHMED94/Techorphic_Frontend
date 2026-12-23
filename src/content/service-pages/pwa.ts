import type { ServicePage } from './types';

export const pwa: ServicePage = {
  slug: 'progressive-web-app-development',
  name: 'Progressive Web App Development',
  description:
    'Web apps people can add to their home screen, with offline use and notifications. Learn what works on iPhone and Android, and get an estimate.',
  intro:
    'We build web apps that people open from a link, add to their home screen and can keep using when the connection drops.',
  builds: {
    heading: 'What a progressive web app can do',
    items: [
      {
        title: 'Install without a store',
        text: 'People add it to their home screen from the browser. It opens in its own window like any other app.',
      },
      {
        title: 'Work with a poor connection',
        text: 'Pages and data can be saved on the device, and changes sent when the connection returns.',
      },
      {
        title: 'Send notifications',
        text: 'Order updates, reminders and messages, once the person has agreed to receive them.',
      },
      {
        title: 'Update by itself',
        text: 'New versions arrive when people open it. There is no store review to wait for.',
      },
    ],
  },
  fit: {
    heading: 'Web app or store app?',
    goodHeading: 'A progressive web app works well when',
    good: [
      'People arrive through a link, a QR code or a search, and should start at once.',
      'Staff need a tool on many kinds of device, including laptops.',
      'You already have a web app and want it to feel better on phones.',
    ],
    otherHeading: 'Choose a store app when',
    other: [
      'You expect people to search for you in the App Store or Google Play.',
      'The app needs Bluetooth, background location or other deep access to the phone.',
      'Most of your users have iPhones and notifications are central to the idea.',
    ],
  },
  guide: {
    heading: 'What works on each phone',
    intro:
      'Browsers do not treat web apps equally. It is better to know the limits before you choose this route.',
    items: [
      {
        title: 'Installing on Android',
        text: 'Chrome can offer to install the app, and your own page can show an install button.',
      },
      {
        title: 'Installing on iPhone',
        text: 'People have to use the share menu and choose Add to Home Screen. Many do not know this, so your app should show them how.',
      },
      {
        title: 'Notifications on iPhone',
        text: 'They work from iOS 16.4, but only after the person has added the app to their home screen.',
      },
      {
        title: 'Offline use',
        text: 'Works on both. Someone still has to decide what is saved, for how long, and what happens if two people change the same thing.',
      },
      {
        title: 'Stored data',
        text: 'Browsers may clear saved data when space is short or an app is not used for some time. Important data belongs on your server too.',
      },
    ],
  },
  steps: [
    {
      title: 'Decide what works offline',
      text: 'We list each task and agree which ones must work without a connection.',
    },
    {
      title: 'Design for the phone first',
      text: 'You see the screens at phone size, including the steps for installing.',
    },
    {
      title: 'Build and test',
      text: 'We test on real iPhones and Android phones, with the connection slowed down and switched off.',
    },
    {
      title: 'Launch and watch',
      text: 'We put it live and check how many people install it and come back.',
    },
  ],
  questions: {
    heading: 'Questions about progressive web apps',
    items: [
      {
        title: 'Is it cheaper than a mobile app?',
        text: 'Usually, because one version covers phones and computers and there are no store releases. Offline use can add a lot of work, so the saving depends on how much of the app must run without a connection.',
      },
      {
        title: 'Can it go in the app stores as well?',
        text: 'Google Play accepts web apps that are packaged correctly. Apple is stricter and can reject an app that only repackages a website.',
      },
      {
        title: 'Can you turn our website into one?',
        text: 'Often, yes. A site that already works well on phones is a good start. We add the install details, saved pages and notifications step by step.',
      },
      {
        title: 'Can people pay inside it?',
        text: 'Yes. You can take card payments through a provider such as Stripe, because store payment rules do not apply to a website.',
      },
    ],
  },
  related: ['react-nextjs-development', 'cross-platform-app-development', 'ecommerce-development'],
  closing: {
    heading: 'Could a web app be enough?',
    text: 'Tell us who will use it and what must work offline. We will give you an honest view and an estimate.',
  },
};
