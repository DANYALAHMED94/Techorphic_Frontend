import type { ServicePage } from './types';

export const dockerKubernetes: ServicePage = {
  slug: 'docker-kubernetes',
  name: 'Docker and Kubernetes',
  description:
    'Package your app with Docker and run it reliably, with Kubernetes only if you need it. See how to choose and get an estimate.',
  intro:
    'We package your software with Docker so it runs the same everywhere, and set up Kubernetes when you have enough running to need it.',
  builds: {
    heading: 'What we can do',
    items: [
      {
        title: 'Put your app in containers',
        text: 'The app and everything it needs in one package that starts the same way on any machine.',
      },
      {
        title: 'Same setup for every developer',
        text: 'A new team member runs the whole system with one command instead of a day of installation.',
      },
      {
        title: 'Kubernetes setup',
        text: 'A managed cluster on AWS, Azure or Google Cloud, with safe updates and automatic restarts.',
      },
      {
        title: 'Clean-up of an existing setup',
        text: 'Smaller packages, sensible limits, updated versions and fewer surprises on the bill.',
      },
    ],
  },
  fit: {
    heading: 'Do you need Kubernetes?',
    goodHeading: 'Kubernetes is worth it when',
    good: [
      'You run many services that are released separately.',
      'Demand rises and falls, and parts of the system need to grow on their own.',
      'Someone, on your side or ours, will look after it every week.',
    ],
    otherHeading: 'Docker alone is enough when',
    other: [
      'You have one app and one database.',
      'Your traffic fits on one or two servers.',
      'Your team is small and would rather work on the product.',
    ],
  },
  guide: {
    heading: 'From simplest to most complex',
    intro:
      'Each step gives you more control and more to maintain. We suggest the lowest one that meets your needs.',
    items: [
      {
        title: 'One server with Docker Compose',
        text: 'Several containers on one machine. It is cheap and easy to understand, but if the machine stops, so does your app.',
      },
      {
        title: 'A managed container service',
        text: 'Google Cloud Run, Azure Container Apps or Amazon ECS run your containers and restart them for you. This suits many growing products.',
      },
      {
        title: 'Managed Kubernetes',
        text: 'The cloud provider looks after the control system, and you look after what runs on it. It is powerful, and has a lot to learn.',
      },
      {
        title: 'Your own Kubernetes',
        text: 'You run all of it on your own machines. It makes sense only for strict rules about location, or for a team that does this full time.',
      },
    ],
  },
  steps: [
    {
      title: 'Understand the system',
      text: 'We list the parts, what each needs and how they talk to each other.',
    },
    { title: 'Package', text: 'We put each part in a container and check it behaves as before.' },
    {
      title: 'Run it alongside',
      text: 'The new setup runs next to the old one until you are satisfied with it.',
    },
    {
      title: 'Switch and teach',
      text: 'We move traffic over and show your team how to release, check logs and recover.',
    },
  ],
  questions: {
    heading: 'Questions about containers',
    items: [
      {
        title: 'What is the difference between Docker and Kubernetes?',
        text: 'Docker packages an app so it can run anywhere. Kubernetes decides where many of those packages run, restarts them and spreads the load. You can use the first without the second.',
      },
      {
        title: 'Will it lower our hosting bill?',
        text: 'It can if you have many half-empty servers. For a small system, Kubernetes often costs more, because the cluster has its own running cost. We compare before you decide.',
      },
      {
        title: 'Should the database be in a container too?',
        text: 'For development, yes. For live data, a managed database is usually safer, because backups and updates are handled for you.',
      },
      {
        title: 'Can you put an old application in a container?',
        text: 'Often, yes. Apps that save files on the server or need a licence tied to a machine take more work. We check that first.',
      },
    ],
  },
  related: ['ci-cd-setup', 'cloud-infrastructure-monitoring', 'serverless-development'],
  closing: {
    heading: 'Not sure how far to go?',
    text: 'Tell us what you run and how many people look after it. We will recommend the simplest setup that works.',
  },
};
