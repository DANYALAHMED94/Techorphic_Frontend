import type { ServicePage } from './types';

export const businessIntelligence: ServicePage = {
  slug: 'business-intelligence',
  name: 'Business Intelligence and Data Visualization',
  description:
    'Dashboards and reports from your sales, finance and operations data in Power BI, Data Studio or your own app. See how to choose.',
  intro:
    'We bring your numbers together from different systems and turn them into dashboards that people open and act on.',
  builds: {
    heading: 'What we can build',
    items: [
      {
        title: 'Management dashboards',
        text: 'Sales, costs and progress towards targets on one page, updated by themselves.',
      },
      {
        title: 'Team reports',
        text: 'The daily figures each team needs, without copying from spreadsheets.',
      },
      {
        title: 'Charts inside your product',
        text: 'Reports your own customers see when they log in.',
      },
      {
        title: 'Clean, agreed numbers',
        text: 'One definition of a sale, a customer or an active user, used in every report.',
      },
    ],
  },
  fit: {
    heading: 'Do you need a dashboard?',
    goodHeading: 'It is worth building when',
    good: [
      'Someone spends hours each month putting the same report together.',
      'Two departments bring different numbers to the same meeting.',
      'You find out about a bad week when the month is over.',
    ],
    otherHeading: 'A spreadsheet is fine when',
    other: [
      'One person needs the numbers, once in a while.',
      'The data lives in one system that already has good reports.',
      'Nobody can name a decision the dashboard would change.',
    ],
  },
  guide: {
    heading: 'Which chart for which question?',
    intro: 'A good chart answers one question at a glance. These choices work in most reports.',
    items: [
      {
        title: 'How has it changed?',
        text: 'A line chart. Include the same period last year, so a normal season is not mistaken for a trend.',
      },
      { title: 'Which is bigger?', text: 'A bar chart, sorted, starting from zero.' },
      {
        title: 'What is it made of?',
        text: 'One stacked bar, or a pie with two or three slices. With more parts, use bars.',
      },
      {
        title: 'Are we on target?',
        text: 'The number itself, large, next to the target and the last period. No dial needed.',
      },
      {
        title: 'What exactly was it?',
        text: 'A table. People who check invoices want figures, not shapes.',
      },
    ],
  },
  steps: [
    {
      title: 'Start with decisions',
      text: 'We ask each reader what they would do if a number went up or down.',
    },
    {
      title: 'Check the sources',
      text: 'We find where each number comes from and why existing reports disagree.',
    },
    {
      title: 'Build one page',
      text: 'A first dashboard goes to the people who will use it, and we watch what they ignore.',
    },
    {
      title: 'Extend and hand over',
      text: 'We add what is missing, remove what is not used and show your team how to change it.',
    },
  ],
  questions: {
    heading: 'Questions about dashboards and reports',
    items: [
      {
        title: 'Power BI, Data Studio or custom?',
        text: 'Power BI suits companies on Microsoft 365. Google’s Data Studio has a free version and works well with Google Ads, Analytics and Sheets. A custom dashboard makes sense inside your own product, or when customers will see it.',
      },
      {
        title: 'Can you combine data from several systems?',
        text: 'Yes, if each one has an export or an API. With two or three small sources we can connect them directly. With more, a data warehouse keeps reports fast and consistent.',
      },
      {
        title: 'How up to date will the numbers be?',
        text: 'Daily is enough for most decisions and the cheapest to run. Hourly or live is possible where someone acts within the hour.',
      },
      {
        title: 'What does it cost?',
        text: 'The charts are the quick part. Joining and cleaning the data takes most of the time, so the number and state of your sources decide the price. Some tools also charge per user each month.',
      },
    ],
  },
  related: ['data-engineering', 'predictive-analytics', 'full-stack-development'],
  closing: {
    heading: 'Which number do you need every morning?',
    text: 'Tell us that, and where the data lives today. We will reply with questions and an estimate.',
  },
};
