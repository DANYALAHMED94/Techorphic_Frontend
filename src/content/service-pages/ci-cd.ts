import type { ServicePage } from './types';

export const ciCd: ServicePage = {
  slug: 'ci-cd-setup',
  name: 'CI/CD and Continuous Integration',
  description:
    'Automatic testing and releases for your website or app with GitHub Actions, GitLab or Azure DevOps. See what to automate first.',
  intro:
    'We set up a pipeline that tests every change to your software and releases it the same way each time.',
  builds: {
    heading: 'What we can set up',
    items: [
      {
        title: 'Checks on every change',
        text: 'Tests, code checks and a trial build run before a change can be merged.',
      },
      {
        title: 'Preview versions',
        text: 'Each change gets its own link, so you can look at it before it goes live.',
      },
      {
        title: 'One-step releases',
        text: 'The same steps run every time, with a record of who released what.',
      },
      {
        title: 'Mobile app releases',
        text: 'Test versions sent to TestFlight and Google Play without a developer’s own laptop.',
      },
    ],
  },
  fit: {
    heading: 'Do you need a pipeline?',
    goodHeading: 'It pays off when',
    good: [
      'Releases take hours, or only one person knows how to do them.',
      'Fixing one thing often breaks another and customers find out first.',
      'Two or more developers work on the same code.',
    ],
    otherHeading: 'Keep it simple when',
    other: [
      'Your site is on a website builder that handles this for you.',
      'The software changes once or twice a year.',
      'There are no tests yet. We would add a few for the key journeys first.',
    ],
  },
  guide: {
    heading: 'What the terms mean',
    intro:
      'CI and CD are often sold as one thing. They are separate steps, and you can stop after the first.',
    items: [
      {
        title: 'Continuous integration',
        text: 'Developers combine their work often, and each change is built and tested automatically. Problems show up within minutes instead of at the end of a project.',
      },
      {
        title: 'Continuous delivery',
        text: 'Every change that passes is ready to release. A person still decides when.',
      },
      {
        title: 'Continuous deployment',
        text: 'Every change that passes goes live by itself. This needs good tests, good monitoring and a quick way back.',
      },
      {
        title: 'Rollback',
        text: 'A way to return to the previous version quickly. We set this up and try it before you need it.',
      },
    ],
  },
  steps: [
    {
      title: 'Watch a release',
      text: 'We follow how you release today and write down each step, wait and workaround.',
    },
    {
      title: 'Automate the checks',
      text: 'We start with the build and the tests, because they carry no risk for the live site.',
    },
    {
      title: 'Automate the release',
      text: 'We release to a test version first, then to the live one, with passwords stored safely.',
    },
    {
      title: 'Hand over',
      text: 'Your team makes a release with us watching, and keeps a short guide.',
    },
  ],
  questions: {
    heading: 'Questions about CI/CD',
    items: [
      {
        title: 'Which tool should we use?',
        text: 'Normally the one that comes with where your code already lives: GitHub Actions, GitLab CI or Azure DevOps. A separate tool is only worth it for special needs.',
      },
      {
        title: 'We have no tests. Is it still useful?',
        text: 'Yes. A check that the software builds and starts already catches some mistakes. We then add tests for the journeys that would hurt most if they failed.',
      },
      {
        title: 'How much does it cost?',
        text: 'One website with a simple release is a small job. Several systems, mobile apps and strict approvals take longer. The tools often have a free allowance and then charge by the minute.',
      },
      {
        title: 'Is it safe to automate releases?',
        text: 'It is safer than doing it by hand if it is set up well. Each step is recorded, access is limited, and nobody needs the live passwords on their own computer.',
      },
    ],
  },
  related: ['docker-kubernetes', 'qa-testing', 'cloud-infrastructure-monitoring'],
  closing: {
    heading: 'Tired of risky releases?',
    text: 'Tell us how you release today and where your code lives. We will reply with questions and an estimate.',
  },
};
