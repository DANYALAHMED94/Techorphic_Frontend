import type { ServicePage } from './types';

export const infrastructure: ServicePage = {
  slug: 'cloud-infrastructure-monitoring',
  name: 'Infrastructure as Code and Monitoring',
  description:
    'Cloud setup written as code with Terraform, plus monitoring and alerts that tell you what broke. See where to start and get an estimate.',
  intro:
    'We describe your cloud setup in code so it can be repeated and reviewed, and add monitoring so you hear about problems before your customers do.',
  builds: {
    heading: 'What we can set up',
    items: [
      {
        title: 'Infrastructure as code',
        text: 'Servers, databases, networks and access written in files with a history of every change.',
      },
      {
        title: 'Matching environments',
        text: 'A test version built from the same files as the live one, so tests mean something.',
      },
      {
        title: 'Monitoring and dashboards',
        text: 'Speed, errors, use and cost on one screen that people can read.',
      },
      {
        title: 'Useful alerts',
        text: 'A message to the right person when customers are affected, with a note on what to do.',
      },
    ],
  },
  fit: {
    heading: 'When is this worth doing?',
    goodHeading: 'Now is a good time if',
    good: [
      'Only one person knows how the servers are set up.',
      'Customers tell you about failures before your own tools do.',
      'You need a second environment, such as one for testing or for another country.',
    ],
    otherHeading: 'It can wait if',
    other: [
      'You run one site on managed hosting. A simple uptime check may be enough.',
      'You are about to change provider. Write the new setup as code instead.',
      'The product is an early trial that you may throw away.',
    ],
  },
  guide: {
    heading: 'What to monitor first',
    intro:
      'Too many alerts are as bad as none, because people stop reading them. Start with what your customers would notice.',
    items: [
      {
        title: 'Is it up?',
        text: 'A check from outside, every minute, on the pages that matter: home, login and payment.',
      },
      {
        title: 'Is it slow?',
        text: 'How long pages take for most visitors and for the slowest few. An average hides the people who are waiting.',
      },
      {
        title: 'Is it failing?',
        text: 'The share of requests that end in an error, compared with a normal day.',
      },
      {
        title: 'Is it about to run out?',
        text: 'Disk space, database connections, certificates and domain renewals. These failures give weeks of warning.',
      },
      {
        title: 'Is the work getting done?',
        text: 'Orders per hour, emails sent, nightly jobs finished. A system can be up and still not be doing its job.',
      },
    ],
  },
  steps: [
    {
      title: 'Record what exists',
      text: 'We list what is running, who has access and what nobody recognises.',
    },
    {
      title: 'Add monitoring first',
      text: 'Alerts come before changes, so we can see the effect of everything that follows.',
    },
    {
      title: 'Write it as code',
      text: 'We bring one part at a time under control, starting with the lowest risk.',
    },
    {
      title: 'Practise',
      text: 'We rebuild the test environment from the files, to prove that it works.',
    },
  ],
  questions: {
    heading: 'Questions about infrastructure and monitoring',
    items: [
      {
        title: 'What is infrastructure as code?',
        text: 'Your cloud setup is written in text files instead of being clicked together in a web page. Changes can be reviewed, repeated and undone. Terraform and the similar OpenTofu are common tools for it.',
      },
      {
        title: 'Can you do this without rebuilding everything?',
        text: 'Yes. Existing resources can be brought into the files one at a time while they keep running.',
      },
      {
        title: 'Which monitoring tool should we use?',
        text: 'Your cloud’s own tools are enough for many systems. Grafana suits teams that want one view over several sources. Paid services save setup time but can become expensive as logs grow.',
      },
      {
        title: 'Will you answer alerts at night?',
        text: 'That depends on the support we agree. Tell us which hours matter to your business, and we will say what we can cover before you sign anything.',
      },
    ],
  },
  related: ['cloud-migration', 'ci-cd-setup', 'docker-kubernetes', 'aws-integration'],
  closing: {
    heading: 'Want fewer surprises?',
    text: 'Tell us what you run and what went wrong last time. We will reply with questions and an estimate.',
  },
};
