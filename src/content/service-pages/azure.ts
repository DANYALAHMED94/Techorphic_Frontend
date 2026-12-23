import type { ServicePage } from './types';

export const azure: ServicePage = {
  slug: 'azure-development',
  name: 'Azure Development',
  description:
    'Host and connect your apps on Microsoft Azure, with staff sign-in, databases and monitoring. See when Azure fits and get an estimate.',
  intro:
    'We host, connect and maintain apps on Microsoft Azure, for companies that already work with Microsoft tools.',
  builds: {
    heading: 'What we can set up on Azure',
    items: [
      {
        title: 'App hosting',
        text: 'Websites, APIs and background jobs, with separate test and live versions.',
      },
      {
        title: 'Staff sign-in',
        text: 'People use the Microsoft account they already have, and lose access when they leave.',
      },
      {
        title: 'Databases and files',
        text: 'Managed SQL or PostgreSQL databases and file storage, with backups.',
      },
      {
        title: 'Deployments and alerts',
        text: 'Releases from GitHub or Azure DevOps, with logs, health checks and budget alerts.',
      },
    ],
  },
  fit: {
    heading: 'Is Azure the right cloud for you?',
    goodHeading: 'Azure is a natural fit when',
    good: [
      'Your staff use Microsoft 365 and you want one login for everything.',
      'You have .NET applications or SQL Server databases.',
      'Your IT team or a customer already requires Azure.',
    ],
    otherHeading: 'Consider another option when',
    other: [
      'You are launching a mobile app from nothing. Firebase may get you there sooner.',
      'Your developers know AWS well and nothing ties you to Microsoft.',
      'You have one small website. Azure is more than you need.',
    ],
  },
  guide: {
    heading: 'Azure services in plain words',
    intro:
      'Azure has many services with similar names. A typical business app needs only a handful.',
    items: [
      {
        title: 'App Service',
        text: 'Runs a website or API without you managing a server. This is where most business apps start.',
      },
      {
        title: 'Azure Functions',
        text: 'Runs small jobs when something happens, such as a new file or a scheduled time.',
      },
      {
        title: 'Azure SQL Database',
        text: 'A managed version of SQL Server. Existing SQL Server databases can often move here with few changes.',
      },
      {
        title: 'Microsoft Entra ID',
        text: 'Manages who can sign in. It was called Azure Active Directory, and you may still see that name.',
      },
      { title: 'Blob Storage', text: 'Keeps files, images and backups.' },
      {
        title: 'Azure Monitor',
        text: 'Collects logs and sends alerts when something slows down or fails.',
      },
    ],
  },
  steps: [
    {
      title: 'Check what you have',
      text: 'We look at your Microsoft licences, current apps and access rules.',
    },
    {
      title: 'Plan',
      text: 'We choose the services, estimate the running cost and agree who can access what.',
    },
    {
      title: 'Set up',
      text: 'We build a test version first, connect sign-in and try it with a few of your staff.',
    },
    {
      title: 'Go live',
      text: 'We switch over, watch the alerts and hand over notes to your IT team.',
    },
  ],
  questions: {
    heading: 'Questions about Azure',
    items: [
      {
        title: 'What will Azure cost each month?',
        text: 'It depends on the size of the app and database, and on how many separate environments you keep. If you already own SQL Server or Windows Server licences, some of them may lower the bill. We estimate it before setup.',
      },
      {
        title: 'Can you work with our IT department?',
        text: 'Yes. We can work inside the access and security rules they set, and document what we change.',
      },
      {
        title: 'Can our app use Microsoft 365 data?',
        text: 'Yes, with permission from your administrator. Apps can read calendars, files and contacts through Microsoft’s own API, limited to what you approve.',
      },
      {
        title: 'Does Azure only run Microsoft software?',
        text: 'No. It runs Node.js, Python, PHP, Java and Linux as well as .NET.',
      },
    ],
  },
  related: ['cloud-migration', 'aws-integration', 'google-cloud-development'],
  closing: {
    heading: 'Planning something on Azure?',
    text: 'Tell us what you run today and which Microsoft tools you use. We will reply with questions and an estimate.',
  },
};
