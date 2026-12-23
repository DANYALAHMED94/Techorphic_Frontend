import type { ServicePage } from './types';

export const cloudMigration: ServicePage = {
  slug: 'cloud-migration',
  name: 'Cloud Migration',
  description:
    'Move your website, app or database to AWS, Azure or Google Cloud in planned stages. See the options, the risks and what to check first.',
  intro:
    'We move websites, apps and databases to the cloud in stages, with a way back at each step if something goes wrong.',
  builds: {
    heading: 'What we can move',
    items: [
      {
        title: 'Websites and apps',
        text: 'From shared hosting, an office server or another provider, with the domain switched at the end.',
      },
      {
        title: 'Databases',
        text: 'Copied, checked and kept in step until the switch, so records are not lost in between.',
      },
      {
        title: 'Files and email sending',
        text: 'Uploads, documents, backups and the service that sends your emails.',
      },
      {
        title: 'One cloud to another',
        text: 'Moves between AWS, Azure and Google Cloud, when cost or a contract requires it.',
      },
    ],
  },
  fit: {
    heading: 'Should you move at all?',
    goodHeading: 'Moving is worth it when',
    good: [
      'Your server is old, and nobody is sure what would happen if it failed.',
      'You pay for capacity you use only a few days a year.',
      'Your current provider cannot meet a customer’s security or location needs.',
    ],
    otherHeading: 'Staying put may be wiser when',
    other: [
      'Your costs are low and steady and nothing is broken.',
      'You are replacing the software soon. Move the new version instead.',
      'The only goal is to save money. Some systems cost more in the cloud.',
    ],
  },
  guide: {
    heading: 'Three ways to move',
    intro:
      'You can use a different approach for each system. The right one depends on how long you plan to keep it.',
    items: [
      {
        title: 'Move it as it is',
        text: 'The app runs on a cloud server much like before. It is the quickest route and changes the least, but it brings few of the cloud’s benefits.',
      },
      {
        title: 'Adjust it',
        text: 'Small changes, such as a managed database and separate file storage. This removes a lot of maintenance for a moderate amount of work.',
      },
      {
        title: 'Rebuild parts of it',
        text: 'The app is changed to scale and deploy more easily. It takes the longest and only pays off for software you will keep for years.',
      },
    ],
  },
  steps: [
    {
      title: 'List everything',
      text: 'We record each app, database, scheduled job and connection, including the ones people forget.',
    },
    {
      title: 'Rehearse',
      text: 'We move a copy first, time it and fix what breaks while your live system carries on.',
    },
    {
      title: 'Switch',
      text: 'We move the real thing at a quiet hour that you choose, with a tested way back.',
    },
    {
      title: 'Settle',
      text: 'We compare speed, errors and cost with before, then close the old system when you agree.',
    },
  ],
  questions: {
    heading: 'Questions about moving to the cloud',
    items: [
      {
        title: 'Will our site go offline?',
        text: 'Many sites can move with little or no downtime. Systems that write data all the time may need a short pause for the final copy. The rehearsal tells us how long.',
      },
      {
        title: 'What does a migration cost?',
        text: 'The number of systems and the connections between them matter most. Also plan for a period of paying for both the old and new hosting. We estimate after listing what you have.',
      },
      {
        title: 'Which cloud should we choose?',
        text: 'Start with what your team knows and what your software needs. For most small systems, any of the three will do the job.',
      },
      {
        title: 'What usually goes wrong?',
        text: 'Forgotten things: a scheduled job, a fixed server address in a partner’s settings, or an email service that blocks the new server. That is why we list and rehearse first.',
      },
    ],
  },
  related: [
    'aws-integration',
    'azure-development',
    'google-cloud-development',
    'cloud-infrastructure-monitoring',
  ],
  closing: {
    heading: 'Thinking about a move?',
    text: 'Tell us what you run and where it runs today. We will tell you whether it is worth moving, and send an estimate.',
  },
};
