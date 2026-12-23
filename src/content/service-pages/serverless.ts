import type { ServicePage } from './types';

export const serverless: ServicePage = {
  slug: 'serverless-development',
  name: 'Serverless Development',
  description:
    'Backends with no servers for you to manage, on Firebase or AWS. See a serverless app Techorphic has built, when it fits, and get an estimate.',
  intro:
    'We build backends that run only when they are needed, so there are no servers for your team to manage or update.',
  work: {
    heading: 'A serverless app we built',
    linkLabel: 'See a serverless app',
    projects: [
      {
        key: 'owensboro',
        summary:
          'The community app for Owensboro, Kentucky runs without a server of its own. Google’s Firebase stores the data and keeps chats up to date, and small cloud functions do the work behind the scenes.',
        highlights: [
          'Cloud Firestore for data shared by the iOS and Android apps',
          'Cloud Functions for the backend logic',
          'A web admin panel on the same backend',
        ],
      },
    ],
  },
  builds: {
    heading: 'What we use serverless for',
    items: [
      {
        title: 'App backends',
        text: 'Accounts, data and notifications for a mobile or web app, without running a server.',
      },
      {
        title: 'Background jobs',
        text: 'Resizing images, sending emails or creating reports when something happens in your app.',
      },
      {
        title: 'Scheduled tasks',
        text: 'Reminders, clean-ups and daily summaries that run on a timetable.',
      },
      {
        title: 'Connections between systems',
        text: 'Small functions that react to a payment, a form or an update in another tool.',
      },
    ],
  },
  fit: {
    heading: 'Is serverless right for you?',
    goodHeading: 'It works well when',
    good: [
      'You are launching something new and cannot predict how many people will use it.',
      'Use comes in bursts, such as evenings, events or campaigns.',
      'Nobody on your team wants to look after servers.',
    ],
    otherHeading: 'A regular server may be better when',
    other: [
      'Your system is busy all day, every day. A fixed server can cost less.',
      'Single jobs run for a long time, such as heavy data processing.',
      'You must be able to move to another provider quickly.',
    ],
  },
  guide: {
    heading: 'What serverless changes in practice',
    intro:
      'There are still servers, but the cloud provider runs them. That removes some work and brings a few trade-offs you should know about.',
    items: [
      {
        title: 'The bill follows use',
        text: 'You pay for requests, running time and stored data instead of a machine that is always on. A quiet month costs little, and a busy one costs more, so we set spending alerts.',
      },
      {
        title: 'Growth is automatic, within limits',
        text: 'More copies of your code start when more people arrive. Your database and any outside services also have to keep up, so we design for that.',
      },
      {
        title: 'The first request can be slower',
        text: 'Code that has not run for a while takes a moment to start. For screens where that matters, some capacity can be kept ready for an extra cost.',
      },
      {
        title: 'Database habits matter',
        text: 'Some serverless databases charge for each record read. A badly planned screen can read thousands of records at once, so the data has to be organised around how it is used.',
      },
    ],
  },
  steps: [
    {
      title: 'Estimate',
      text: 'We work out likely use and compare the running cost with a regular server.',
    },
    {
      title: 'Plan the data',
      text: 'We organise the data around your screens and decide who may read and change it.',
    },
    {
      title: 'Build and test',
      text: 'We test in a separate copy of the system, so your live data is never touched.',
    },
    {
      title: 'Launch and watch',
      text: 'We turn on logs and spending alerts, then adjust once real use is visible.',
    },
  ],
  questions: {
    heading: 'Questions about serverless',
    items: [
      {
        title: 'Is serverless cheaper?',
        text: 'Often for new or uneven traffic, because you do not pay for idle time. With steady, heavy use a regular server can be cheaper. We compare both before you decide.',
      },
      {
        title: 'Firebase or AWS Lambda?',
        text: 'Firebase is quick to start with and suits mobile apps, because sign-in, data and notifications come together. AWS Lambda suits systems that already use AWS or need its other services.',
      },
      {
        title: 'Are we tied to one provider?',
        text: 'Partly. The database is the hardest part to move. We can keep your own business rules separate from the provider’s tools, which makes a later move easier.',
      },
      {
        title: 'Can we move an existing backend to serverless?',
        text: 'Yes, and it does not have to happen all at once. Background jobs are usually a safe first step, while the main system stays where it is.',
      },
    ],
  },
  related: ['google-cloud-development', 'aws-integration', 'flutter-app-development'],
  closing: {
    heading: 'Wondering if serverless fits?',
    text: 'Tell us what the system does and how many people use it. We will reply with questions and an estimate.',
  },
};
