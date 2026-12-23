import type { ServicePage } from './types';

export const googleCloud: ServicePage = {
  slug: 'google-cloud-development',
  name: 'Google Cloud Development',
  description:
    'Apps and backends on Google Cloud and Firebase: hosting, data, sign-in and notifications. See an app Techorphic has built on it and get an estimate.',
  intro:
    'We build and host apps on Google Cloud and Firebase, from a first mobile app backend to a system with its own database and reports.',
  work: {
    heading: 'Built on Google’s platform',
    linkLabel: 'See what we have built',
    projects: [
      {
        key: 'owensboro',
        summary:
          'The Owensboro App uses Firebase, Google’s app platform, for its iOS and Android apps and its admin panel. Residents see events, chats and groups that stay up to date on every device.',
        highlights: [
          'Data in Cloud Firestore, shared by both apps',
          'Backend logic in Cloud Functions',
          'Admin panel built with Next.js',
        ],
      },
    ],
  },
  builds: {
    heading: 'What we can set up on Google Cloud',
    items: [
      {
        title: 'Mobile app backends',
        text: 'Sign-in, data, file storage and push notifications with Firebase.',
      },
      {
        title: 'Hosting for web apps and APIs',
        text: 'Your code running on Cloud Run or a virtual machine, with your own domain.',
      },
      {
        title: 'Maps and location',
        text: 'Google Maps in your website or app, for store finders, deliveries and nearby search.',
      },
      {
        title: 'Monitoring and cost alerts',
        text: 'Logs, error alerts and budget alerts from the first day.',
      },
    ],
  },
  fit: {
    heading: 'Is Google Cloud the right home?',
    goodHeading: 'It is a strong choice when',
    good: [
      'You are building a mobile app and want sign-in, data and notifications in one place.',
      'Your product depends on Google Maps or other Google services.',
      'You plan to analyse a lot of data and want to use BigQuery.',
    ],
    otherHeading: 'Look at another cloud when',
    other: [
      'Your company already runs on AWS or Microsoft Azure and your team knows it.',
      'A customer’s contract names a different provider.',
      'You only need a simple website. Basic hosting will do.',
    ],
  },
  guide: {
    heading: 'Firebase or the rest of Google Cloud?',
    intro:
      'Firebase is part of Google Cloud, made for app developers. Many products start there and add other services when they need them.',
    items: [
      {
        title: 'Start with Firebase when',
        text: 'You have a mobile or web app and want to launch soon. It covers sign-in, live data, files and notifications.',
      },
      {
        title: 'Add Cloud Run when',
        text: 'You have your own backend code, or something Firebase does not do. It runs your code in a container and can scale down when nobody is using it.',
      },
      {
        title: 'Add Cloud SQL when',
        text: 'Your data has many relationships, such as orders, invoices and stock. It runs PostgreSQL, MySQL and SQL Server.',
      },
      {
        title: 'Add BigQuery when',
        text: 'You want reports across large amounts of data without slowing down the live app.',
      },
    ],
  },
  steps: [
    {
      title: 'Choose services',
      text: 'We look at your product and pick the few services it needs, with an estimate of the running cost.',
    },
    {
      title: 'Set up access',
      text: 'We create separate test and live projects in your account and limit who can reach each one.',
    },
    {
      title: 'Build and test',
      text: 'You try the app against the test project before anything touches live data.',
    },
    {
      title: 'Launch and support',
      text: 'We switch on alerts, check the first bills with you and keep improving the setup.',
    },
  ],
  questions: {
    heading: 'Questions about Google Cloud',
    items: [
      {
        title: 'What will Google Cloud cost us?',
        text: 'It depends on use: data read and stored, running time and downloads. Firebase has a free level that suits early testing. Tell us how many users you expect and we will estimate the monthly cost.',
      },
      {
        title: 'Will we outgrow Firebase?',
        text: 'Many products do not. When something needs more, such as complex reports, you can add other Google Cloud services beside it instead of starting again.',
      },
      {
        title: 'Is our data safe in Firebase?',
        text: 'It is as safe as its access rules. Loose rules are a common cause of leaks, so we write rules for each type of data and test them before launch.',
      },
      {
        title: 'Can you move us from another cloud?',
        text: 'Yes. We review what you run now, plan the move in stages and keep the old system available until the new one has proved itself.',
      },
    ],
  },
  related: ['serverless-development', 'aws-integration', 'android-app-development'],
  closing: {
    heading: 'Building on Google Cloud?',
    text: 'Tell us what you are building and what you already use. We will reply with questions and an estimate.',
  },
};
