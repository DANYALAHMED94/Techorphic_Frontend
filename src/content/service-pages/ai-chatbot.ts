import type { ServicePage } from './types';

export const aiChatbot: ServicePage = {
  slug: 'ai-chatbot-development',
  name: 'AI Chatbot and Language Processing',
  description:
    'Chatbots that answer from your own documents, and tools that read, sort and summarise text. See what works, what to check, and get an estimate.',
  intro:
    'We build chatbots that answer from your own information, and tools that read, sort and summarise text so your team does not have to.',
  builds: {
    heading: 'What we can build',
    items: [
      {
        title: 'Customer support chatbots',
        text: 'Answers from your help pages and policies, with a handover to a person when needed.',
      },
      {
        title: 'Internal assistants',
        text: 'Staff ask a question and get an answer from your documents, with a link to the source.',
      },
      {
        title: 'Document processing',
        text: 'Names, dates and totals taken from forms, invoices and contracts.',
      },
      {
        title: 'Sorting and routing',
        text: 'Emails, tickets and reviews labelled by topic or urgency and sent to the right person.',
      },
      {
        title: 'Summaries',
        text: 'Long calls, reports or message threads turned into short notes to review.',
      },
      {
        title: 'Search by meaning',
        text: 'People find the right page even when they do not use your exact words.',
      },
    ],
  },
  fit: {
    heading: 'Is a chatbot the right answer?',
    goodHeading: 'It can help when',
    good: [
      'Your team answers the same questions every day.',
      'The answers are already written down and kept up to date.',
      'A wrong answer is a nuisance, not a danger, or a person checks it first.',
    ],
    otherHeading: 'Try something simpler when',
    other: [
      'You get a handful of questions a day. A better help page may solve it.',
      'Customers only need to track an order or book a slot. A form or button is quicker than a chat.',
      'Your documents contradict each other. The chatbot will repeat the confusion.',
    ],
  },
  guide: {
    heading: 'How to keep the answers reliable',
    intro:
      'Language models can sound certain and still be wrong. These measures reduce that, and they matter more than which model you pick.',
    items: [
      {
        title: 'Answer from your sources',
        text: 'The chatbot looks up your own documents first and answers from what it finds, with a link so people can check.',
      },
      {
        title: 'Allow “I don’t know”',
        text: 'When nothing relevant is found, it should say so and offer a person.',
      },
      {
        title: 'Test with real questions',
        text: 'We collect questions your customers have asked, agree the right answers and measure the chatbot against them before launch and after each change.',
      },
      {
        title: 'Limit what it can do',
        text: 'Reading an order status is low risk. Giving a refund is not. Actions that cost money should need approval.',
      },
      {
        title: 'Protect personal data',
        text: 'We decide what is sent to the model provider, what is stored and for how long, and leave out what is not needed.',
      },
    ],
  },
  steps: [
    {
      title: 'Pick one job',
      text: 'We choose a single task, and agree how you will know that it works.',
    },
    {
      title: 'Try it on your data',
      text: 'A small trial with your documents shows whether the idea holds up before you pay for a full build.',
    },
    {
      title: 'Build and test',
      text: 'Your staff use it first and mark answers as right or wrong.',
    },
    {
      title: 'Launch with care',
      text: 'We open it to some customers, read the conversations and widen it from there.',
    },
  ],
  questions: {
    heading: 'Questions about chatbots and text tools',
    items: [
      {
        title: 'What does an AI chatbot cost to run?',
        text: 'Model providers charge by the amount of text read and written. A short answer costs very little, while long documents and long chats cost more. We estimate the monthly cost from your expected number of conversations.',
      },
      {
        title: 'Do you train a model on our data?',
        text: 'Usually there is no need. Looking up your documents at the time of the question is cheaper, and updates as soon as a document changes. Training helps in narrower cases, such as unusual labels or a strict writing style.',
      },
      {
        title: 'Can it work in other languages?',
        text: 'Current models handle many languages, though quality differs. We test in the languages your customers use before promising anything.',
      },
      {
        title: 'Can it connect to WhatsApp or our website?',
        text: 'Yes. A website chat is the simplest. WhatsApp needs a business account and has its own rules and fees, which we check with you first.',
      },
    ],
  },
  related: ['predictive-analytics', 'computer-vision-development', 'full-stack-development'],
  closing: {
    heading: 'Have a task in mind for AI?',
    text: 'Tell us which questions or documents take up your team’s time. We will tell you whether AI is a good fit.',
  },
};
