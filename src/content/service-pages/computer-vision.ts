import type { ServicePage } from './types';

export const computerVision: ServicePage = {
  slug: 'computer-vision-development',
  name: 'Computer Vision Development',
  description:
    'Software that reads documents, counts items and checks images. See what computer vision can do, which photos you need, and get an estimate.',
  intro:
    'We build software that gets useful information from photos and video, such as reading a document, counting items or spotting a fault.',
  builds: {
    heading: 'What we can build',
    items: [
      {
        title: 'Reading text in images',
        text: 'Receipts, ID cards, labels and meter readings turned into data you can use.',
      },
      {
        title: 'Finding and counting',
        text: 'Items on a shelf, vehicles in a car park or parts on a tray.',
      },
      {
        title: 'Quality checks',
        text: 'Photos compared with what a good product looks like, with doubtful ones sent to a person.',
      },
      {
        title: 'Image search and tagging',
        text: 'Large photo libraries labelled, so people can find a picture by what is in it.',
      },
    ],
  },
  fit: {
    heading: 'Will it work for your problem?',
    goodHeading: 'The chances are good when',
    good: [
      'A person can do the task by looking at the picture for a few seconds.',
      'You control the camera, the distance or the lighting.',
      'You have, or can collect, plenty of example photos.',
    ],
    otherHeading: 'Expect difficulty when',
    other: [
      'Experts disagree about what the picture shows.',
      'The thing you look for is very rare, so there are few examples.',
      'A barcode, a weight sensor or a form would give the same answer for less.',
    ],
  },
  guide: {
    heading: 'What decides the result',
    intro:
      'The photos matter more than the software. These are the points to settle before any development.',
    items: [
      {
        title: 'Photos from the real place',
        text: 'Examples must come from the same cameras, angles and light as daily use. Clean pictures from the internet give false hope.',
      },
      {
        title: 'Agreed labels',
        text: 'Someone who knows the work marks what is in each photo. If two people would mark it differently, the rule needs to be clearer first.',
      },
      {
        title: 'Which mistake is worse',
        text: 'Missing a fault and raising a false alarm have different costs. You choose the balance, and we set the system to match.',
      },
      {
        title: 'Where it runs',
        text: 'In the cloud is simpler to update. On the phone or camera is faster, works offline and keeps images private.',
      },
      {
        title: 'People in the picture',
        text: 'Faces and number plates are personal data in many countries. We blur or avoid them where possible. Get legal advice before using face recognition.',
      },
    ],
  },
  steps: [
    {
      title: 'Look at samples',
      text: 'You send a set of real photos, and we tell you what seems possible.',
    },
    {
      title: 'Run a trial',
      text: 'We test ready-made models first, because training your own may not be needed.',
    },
    {
      title: 'Measure',
      text: 'We check results on photos the system has not seen, and show you the mistakes as well as the successes.',
    },
    {
      title: 'Connect and monitor',
      text: 'We link it to your app or workflow, and keep checking as cameras and products change.',
    },
  ],
  questions: {
    heading: 'Questions about computer vision',
    items: [
      {
        title: 'How many photos do we need?',
        text: 'For common tasks such as reading text, sometimes none, because ready-made models exist. For something specific to you, expect hundreds of examples of each kind at least. A trial gives a better answer.',
      },
      {
        title: 'How accurate will it be?',
        text: 'Nobody can say before testing on your photos. We agree the level you need, measure it in the trial and stop there if it is out of reach.',
      },
      {
        title: 'What does it cost?',
        text: 'Using a ready-made service costs far less than training a model. Collecting and labelling photos is often the largest part of a custom project. We price the trial on its own, so you can decide after it.',
      },
      {
        title: 'Can it work with our existing cameras?',
        text: 'Often, if the picture is sharp enough and we can get at the video. A few sample recordings are the quickest way to find out.',
      },
    ],
  },
  related: ['ai-chatbot-development', 'predictive-analytics', 'cross-platform-app-development'],
  closing: {
    heading: 'Have pictures that need checking?',
    text: 'Tell us what a person looks for today. We will tell you whether software could do it, and what a trial would involve.',
  },
};
