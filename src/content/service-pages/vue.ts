import type { ServicePage } from './types';

export const vue: ServicePage = {
  slug: 'vue-js-development',
  name: 'Vue.js Development',
  description:
    'New Vue 3 apps, Nuxt websites and upgrades from Vue 2. See what we can build, when Vue is the right choice, and get an estimate.',
  intro:
    'We build web apps with Vue 3 and Nuxt, and move older Vue 2 projects to a version that still gets updates.',
  builds: {
    heading: 'What we can do with Vue',
    items: [
      {
        title: 'New Vue 3 apps',
        text: 'Dashboards, portals and tools with forms, tables and live data.',
      },
      {
        title: 'Nuxt websites',
        text: 'Public pages rendered on the server, so search engines and visitors get the content straight away.',
      },
      {
        title: 'Vue 2 upgrades',
        text: 'A planned move to Vue 3, including the libraries around it that no longer work.',
      },
      {
        title: 'Vue inside an existing site',
        text: 'One interactive part, such as a calculator or booking form, added to pages you already have.',
      },
    ],
  },
  fit: {
    heading: 'Is Vue right for your project?',
    goodHeading: 'Vue is a good choice when',
    good: [
      'Your team already knows Vue, or your current product uses it.',
      'You run a Laravel backend. The two are often used together and there is plenty of shared tooling.',
      'You want to add interactive parts to an existing site a little at a time.',
    ],
    otherHeading: 'React may suit you better when',
    other: [
      'You also want a mobile app that shares code with the website. React Native makes that easier.',
      'You expect to hire many developers. More of them know React in most markets.',
      'You depend on a component library or tool that only supports React.',
    ],
  },
  guide: {
    heading: 'Still on Vue 2?',
    intro:
      'Vue 2 reached the end of its life on 31 December 2023. It still runs, but it no longer gets free security fixes. These are the usual ways forward.',
    items: [
      {
        title: 'Upgrade in place',
        text: 'Best for small and medium apps with few outdated libraries. Vue’s own migration build points out what has to change.',
      },
      {
        title: 'Move page by page',
        text: 'Best for large apps that cannot stop changing. New pages use Vue 3 while old ones keep working until they are replaced.',
      },
      {
        title: 'Rebuild',
        text: 'Worth considering when the design is changing anyway, or when most of the libraries have no Vue 3 version.',
      },
      {
        title: 'Wait, with cover',
        text: 'Paid extended support exists for teams that cannot move yet. It buys time but does not remove the work.',
      },
    ],
  },
  steps: [
    {
      title: 'Review',
      text: 'We look at the features you need or, for an upgrade, the code and libraries you have.',
    },
    { title: 'Plan', text: 'You get a list of the work in order, with the risky parts first.' },
    {
      title: 'Build and test',
      text: 'You follow progress on a private preview link while your current site stays online.',
    },
    { title: 'Release', text: 'We put it live, watch for errors and fix what real use brings up.' },
  ],
  questions: {
    heading: 'Questions about Vue projects',
    items: [
      {
        title: 'How much does a Vue 2 upgrade cost?',
        text: 'The size of the app matters less than its libraries. An old interface library with no Vue 3 version can take longer than everything else. We need to see the code before we can give an estimate.',
      },
      {
        title: 'Is Vue still a safe choice?',
        text: 'Yes. Vue 3 is actively maintained and widely used. It is run by an independent team instead of a large company, which some clients prefer and others want to discuss first.',
      },
      {
        title: 'Do we need Nuxt as well?',
        text: 'You do if people should find your pages through search. For a tool behind a login, Vue on its own is simpler.',
      },
      {
        title: 'Can you work with our Laravel backend?',
        text: 'Yes. Laravel is one of the backend tools we use, so we can work on both sides or on the Vue part alone.',
      },
    ],
  },
  related: [
    'react-nextjs-development',
    'full-stack-development',
    'progressive-web-app-development',
  ],
  closing: {
    heading: 'Have a Vue project?',
    text: 'Tell us what it does and which version it uses, if it already exists. We will reply with questions and an estimate.',
  },
};
