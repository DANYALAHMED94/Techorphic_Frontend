import type { ServicePage } from './types';

export const dataEngineering: ServicePage = {
  slug: 'data-engineering',
  name: 'Data Warehousing and Real-Time Analytics',
  description:
    'Bring data from many systems into one warehouse, process large volumes and see live figures where they matter. See which setup fits.',
  intro:
    'We collect data from your different systems into one place, keep it clean, and process it daily or live, depending on what you need.',
  builds: {
    heading: 'What we can build',
    items: [
      {
        title: 'Data warehouses',
        text: 'One store for sales, product, finance and marketing data, organised for questions instead of transactions.',
      },
      {
        title: 'Data pipelines',
        text: 'Scheduled jobs that copy, clean and join data, and tell you when a source stops working.',
      },
      {
        title: 'Large-scale processing',
        text: 'Logs, sensor readings or years of history that a normal database can no longer handle.',
      },
      {
        title: 'Real-time analytics',
        text: 'Live figures for stock, deliveries, fraud checks or activity in your app.',
      },
    ],
  },
  fit: {
    heading: 'How much do you really need?',
    goodHeading: 'It is time for a warehouse when',
    good: [
      'Reports slow down the system your customers use.',
      'A simple question needs data from three or more places.',
      'You want history that your live systems overwrite or delete.',
    ],
    otherHeading: 'Start smaller when',
    other: [
      'All your data fits in one ordinary database. A copy of it for reports may be enough.',
      'You are collecting data because it might be useful one day.',
      'You have a few million rows. That is not big data, and simple tools are cheaper.',
    ],
  },
  guide: {
    heading: 'Daily, hourly or live?',
    intro:
      'Live data sounds better, but it costs more to build and run. The right speed is how fast someone will react.',
    items: [
      {
        title: 'Once a day',
        text: 'Good for finance, sales reports and planning. It is simple, cheap and easy to repeat when something fails.',
      },
      {
        title: 'Every hour or few minutes',
        text: 'Good for stock, support queues and campaigns. It uses the same tools with a little more care.',
      },
      {
        title: 'Within seconds',
        text: 'Needed when a machine or person acts at once, such as blocking a payment or sending a driver. It uses different tools and needs constant monitoring.',
      },
      {
        title: 'A mix',
        text: 'Often the best answer. One or two live figures, and everything else overnight.',
      },
    ],
  },
  steps: [
    {
      title: 'List questions and sources',
      text: 'We write down what you want to know and which systems hold the answer.',
    },
    {
      title: 'Deliver one answer',
      text: 'We take one important question from source to report, to prove the approach.',
    },
    {
      title: 'Add sources',
      text: 'Each new source comes with checks for missing, late and repeated records.',
    },
    {
      title: 'Run and watch',
      text: 'We set alerts for failed jobs and rising cost, and document where each number comes from.',
    },
  ],
  questions: {
    heading: 'Questions about data warehouses',
    items: [
      {
        title: 'What is the difference between a database and a warehouse?',
        text: 'A normal database handles many small actions, such as saving an order. A warehouse handles large questions over years of data. Keeping them apart means a heavy report cannot slow down your shop.',
      },
      {
        title: 'Which warehouse should we choose?',
        text: 'BigQuery, Snowflake, Amazon Redshift and Microsoft Fabric can all do the job. It usually makes sense to stay with the cloud you already use. For smaller volumes, PostgreSQL is often enough.',
      },
      {
        title: 'What does it cost to run?',
        text: 'You pay for storage, which is cheap, and for processing, which is not always. A badly written report that runs every minute can cost more than everything else, so we set limits and alerts.',
      },
      {
        title: 'What about personal data?',
        text: 'We copy only what the reports need, limit who can see it and plan how to delete a person’s records when they ask.',
      },
    ],
  },
  related: ['business-intelligence', 'predictive-analytics', 'google-cloud-development'],
  closing: {
    heading: 'Data in too many places?',
    text: 'Tell us which systems you use and the question you cannot answer today. We will reply with questions and an estimate.',
  },
};
