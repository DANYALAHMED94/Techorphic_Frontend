import type { ServicePage } from './types';

export const predictiveAnalytics: ServicePage = {
  slug: 'predictive-analytics',
  name: 'Predictive Analytics and Data Science',
  description:
    'Forecast demand, spot customers about to leave and find patterns in your data. See what you need to start and how to judge the results.',
  intro:
    'We use the data you already have to forecast what is likely to happen next and to explain what is behind it.',
  builds: {
    heading: 'What we can help you predict',
    items: [
      {
        title: 'Demand',
        text: 'How much you are likely to sell, so you can plan stock and staff.',
      },
      {
        title: 'Customers about to leave',
        text: 'A list of accounts to contact, with the signs that put them there.',
      },
      {
        title: 'Risk and unusual activity',
        text: 'Orders, payments or readings that do not look like the rest.',
      },
      {
        title: 'Which customers to call first',
        text: 'Enquiries ranked by how similar ones turned out before.',
      },
      {
        title: 'What causes a change',
        text: 'An analysis of why a number moved, with the limits of the answer stated clearly.',
      },
      {
        title: 'Test results',
        text: 'Whether a new price or page made a difference, or the change was only chance.',
      },
    ],
  },
  fit: {
    heading: 'Are you ready for predictions?',
    goodHeading: 'It is worth trying when',
    good: [
      'You have at least a year or two of records that cover the thing you want to predict.',
      'Someone will act on the result, such as ordering less or calling a customer.',
      'You make the same decision often, so small improvements add up.',
    ],
    otherHeading: 'Do something else first when',
    other: [
      'You cannot yet see last month’s numbers easily. Start with reports.',
      'The records are mostly missing or were entered differently each year.',
      'The decision is made once. Expert judgement will serve you better.',
    ],
  },
  guide: {
    heading: 'How to tell if a prediction is any good',
    intro:
      'A model can look impressive and still be no use. Ask these questions of any supplier, including us.',
    items: [
      {
        title: 'Does it beat a simple guess?',
        text: '“Same as last year” is often hard to beat. We always compare with a simple rule, and tell you if the rule wins.',
      },
      {
        title: 'Was it tested on later data?',
        text: 'The model should be built on older records and checked against newer ones it has not seen. That is how it will be used.',
      },
      {
        title: 'Did it see the answer?',
        text: 'Sometimes a field is filled in only after the event, which makes results look perfect. We check for this early.',
      },
      {
        title: 'Is it fair?',
        text: 'Past decisions can carry past bias. This needs special care for loans, hiring or insurance, where laws may also apply.',
      },
      {
        title: 'Is it still right?',
        text: 'Customers and markets change. We compare predictions with what happened and update the model when it drifts.',
      },
    ],
  },
  steps: [
    {
      title: 'Start from the decision',
      text: 'We agree what you would do differently with a good prediction, and what that is worth.',
    },
    {
      title: 'Check the data',
      text: 'We look at what is recorded, what is missing and whether it can answer the question.',
    },
    {
      title: 'Test on the past',
      text: 'We show how the model would have done over earlier months, next to a simple rule.',
    },
    {
      title: 'Put it to use',
      text: 'Results appear where people work, such as a dashboard or your own system, and we track how well they hold up.',
    },
  ],
  questions: {
    heading: 'Questions about predictive analytics',
    items: [
      {
        title: 'How much data do we need?',
        text: 'Enough examples of the thing you want to predict. Ten customers who left are too few, and a few hundred can be a start. Seasonal patterns need more than one full year.',
      },
      {
        title: 'What is the difference between data science and reports?',
        text: 'Reports show what happened. Data science looks for reasons and patterns, and estimates what may come next. Good reports usually come first.',
      },
      {
        title: 'What does a project cost?',
        text: 'Preparing the data often takes more time than building the model. We suggest a small first stage with a clear yes or no at the end, priced separately.',
      },
      {
        title: 'Does our data leave our systems?',
        text: 'It does not have to. We can work inside your own cloud account, and remove names and contact details that the analysis does not need.',
      },
    ],
  },
  related: ['business-intelligence', 'data-engineering', 'ai-chatbot-development'],
  closing: {
    heading: 'What would you like to know in advance?',
    text: 'Tell us the decision and the records you keep. We will tell you whether a prediction is realistic.',
  },
};
