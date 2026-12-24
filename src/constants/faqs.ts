// Questions shown at the bottom of every page. They replace the Strapi list. Service pages
// have their own, more specific questions in content/service-pages.
// State only what the site or the client has confirmed. Leave out prices, project lengths and
// team size until they are.

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'What does Techorphic build?',
    answer:
      'Websites, web apps and mobile apps, along with the backend, admin panel and hosting behind them. You can bring us the whole project or one part of it, such as the design or an app for a system you already run.',
  },
  {
    question: 'What kinds of products have you worked on?',
    answer:
      'They include a streaming platform for independent films (Indie Films R Us), a community app for a city in Kentucky (The Owensboro App) and a hotel booking platform (Hoyaal). Your industry does not have to be on that list. We start by learning how your business works.',
  },
  {
    question: 'How does a project run?',
    answer:
      'We agree what the first version includes, then design the screens so you can see the product before it is built. During the build you try working versions and tell us what to change. After that we handle the launch.',
  },
  {
    question: 'How soon can you start, and how long will it take?',
    answer:
      'We aim to start within one to two weeks of agreeing the scope and contract. The length depends on how much the first version has to do, so we give you a timeline once we know the scope. If you have a fixed date, tell us early and we will plan what fits before it.',
  },
  {
    question: 'How do you charge?',
    answer:
      'There are three ways: a fixed price when the scope is clear, time and materials when it is likely to change, or a dedicated team for ongoing work. We send a free estimate before you commit to anything.',
  },
  {
    question: 'Can we hire a developer full-time?',
    answer:
      'Yes. A dedicated developer works only on your project, full-time. This suits companies that already have a product or a team and need more hands.',
  },
  {
    question: 'Will we depend on you after the project ends?',
    answer:
      'No. App store and cloud accounts are in your name, and the design files are yours. We build with widely used tools such as React, Next.js, Node.js and Flutter, so another team can take over if you ever want that.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'We can stay on to fix bugs, install updates and keep the product fast. We agree what the support covers with you, so you know what to expect.',
  },
  {
    question: 'Can we work together from another country?',
    answer:
      'Yes. Our team is in Lahore, Pakistan, and works with clients worldwide. We agree call times and how to send updates at the start. You can book a first 30-minute call from our contact page.',
  },
];
