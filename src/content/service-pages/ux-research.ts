import type { ServicePage } from './types';

export const uxResearch: ServicePage = {
  slug: 'ux-research-prototyping',
  name: 'UX Research and Prototyping',
  description:
    'User interviews, wireframes and clickable prototypes that show what to build before you pay to build it. See which method fits your question.',
  intro:
    'We find out what your users need, sketch a solution and let them try it, all before you pay for development.',
  builds: {
    heading: 'What we can do',
    items: [
      {
        title: 'User interviews',
        text: 'Conversations with the people you want to serve, about what they do now and where they struggle.',
      },
      {
        title: 'Usability tests',
        text: 'People try your product or prototype while we watch where they hesitate or give up.',
      },
      {
        title: 'Wireframes',
        text: 'Simple layouts that settle content and order without a debate about colours.',
      },
      {
        title: 'Clickable prototypes',
        text: 'Screens linked together, close enough to the real thing to test or to show an investor.',
      },
    ],
  },
  fit: {
    heading: 'Is research worth the time?',
    goodHeading: 'It saves money when',
    good: [
      'You are about to pay for something that is hard to change later.',
      'Your team disagrees about what customers want.',
      'People start a task on your site and many do not finish.',
    ],
    otherHeading: 'You can skip it when',
    other: [
      'The change is small and easy to undo. Release it and see.',
      'You already have clear evidence and it is time to act.',
      'The result would not change the decision.',
    ],
  },
  guide: {
    heading: 'Which method answers which question?',
    intro: 'Research fails when the method does not match the question. This is how we choose.',
    items: [
      {
        title: 'What do people need?',
        text: 'Interviews, and watching them do the task today. Ask about the last time they did it, not about what they might like.',
      },
      {
        title: 'Can people use it?',
        text: 'A usability test. About five people from one user group will reveal many of the biggest problems, and a second round checks the fixes.',
      },
      {
        title: 'Where do people leave?',
        text: 'Analytics. The numbers show where it happens but not why, so follow up with a few tests.',
      },
      {
        title: 'How many people think this?',
        text: 'A survey, once you know what to ask. It is a poor way to discover something new.',
      },
      {
        title: 'Does the layout make sense?',
        text: 'A wireframe. It takes hours to change, and nobody is afraid to criticise a sketch.',
      },
      {
        title: 'Would the full journey work?',
        text: 'A clickable prototype, tested on the device people will really use.',
      },
    ],
  },
  steps: [
    {
      title: 'Agree the question',
      text: 'We write down what you need to decide and what you believe today.',
    },
    {
      title: 'Talk to users',
      text: 'You help us reach the right people. We run the sessions, and you are welcome to listen.',
    },
    {
      title: 'Sketch and prototype',
      text: 'We turn what we heard into wireframes, then into something people can click.',
    },
    {
      title: 'Test and decide',
      text: 'You get the main findings, short clips where people agreed to be recorded, and a list of what to change first.',
    },
  ],
  questions: {
    heading: 'Questions about research and prototypes',
    items: [
      {
        title: 'How is a wireframe different from a prototype?',
        text: 'A wireframe is a plain drawing of one screen. A prototype links screens together so you can click through them. It can look rough or finished.',
      },
      {
        title: 'What if we have no users yet?',
        text: 'We talk to people who have the problem now and solve it another way. Their current workaround tells you a lot about what your product has to beat.',
      },
      {
        title: 'What does it cost?',
        text: 'It depends on how many people we speak to and how hard they are to find. Thank-you payments for participants are a separate cost. A small round is often enough to begin with.',
      },
      {
        title: 'Can you use the prototype as the real product?',
        text: 'No. It only looks as if it works, with no real data behind it. It does make the build faster, because the questions are already answered.',
      },
    ],
  },
  related: ['ui-design', 'mobile-app-design', 'full-stack-development'],
  closing: {
    heading: 'Not sure what to build?',
    text: 'Tell us what you are deciding and who it is for. We will suggest the smallest piece of research that would help.',
  },
};
