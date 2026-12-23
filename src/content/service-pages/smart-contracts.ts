import type { ServicePage } from './types';

export const smartContracts: ServicePage = {
  slug: 'smart-contract-development',
  name: 'Smart Contract Development',
  description:
    'Smart contracts for tokens, payments and shared rules on Ethereum-compatible networks. See the risks, how testing works, and get an estimate.',
  intro:
    'We write and test smart contracts: small programs on a blockchain that hold funds or enforce rules without anyone in the middle.',
  builds: {
    heading: 'What we can write',
    items: [
      {
        title: 'Tokens',
        text: 'Contracts that follow common standards, so wallets and other services recognise them.',
      },
      {
        title: 'Held payments',
        text: 'Money released only when agreed conditions are met, or returned if they are not.',
      },
      {
        title: 'Shared ownership and voting',
        text: 'Rules for who can approve a payment or a change, and how many must agree.',
      },
      {
        title: 'Reviews of existing contracts',
        text: 'A second look at code before you launch it or connect to it.',
      },
    ],
  },
  fit: {
    heading: 'Do you need a smart contract?',
    goodHeading: 'There is a case for one when',
    good: [
      'Several parties must rely on the same rules and none of them should control the system.',
      'Anyone should be able to check how funds are held and moved.',
      'You are building for users who already have crypto wallets.',
    ],
    otherHeading: 'A normal database is better when',
    other: [
      'Your company runs the service and customers already trust it.',
      'You may need to correct or delete records later.',
      'The information is private. Public blockchains show everything.',
    ],
  },
  guide: {
    heading: 'Why testing matters more here',
    intro:
      'A mistake on a website can be fixed the same day. A mistake in a live contract may be permanent, and anyone can try to profit from it.',
    items: [
      {
        title: 'Code is hard to change',
        text: 'A deployed contract cannot simply be edited. It can be designed to be upgraded, but then someone holds the power to change it, and users should know who.',
      },
      {
        title: 'Everything is public',
        text: 'Attackers can read the code and every balance. Hiding a weakness does not work.',
      },
      {
        title: 'Outside data can be manipulated',
        text: 'Prices and results from outside the blockchain need a trusted source. Many losses have started there.',
      },
      {
        title: 'Keys must be protected',
        text: 'Whoever holds the admin key controls what it allows. Important actions should need several approvals.',
      },
      {
        title: 'Independent audit',
        text: 'We test our own work, but the author should not be the only judge. If a contract will hold other people’s money, have a separate firm audit it before launch.',
      },
    ],
  },
  steps: [
    {
      title: 'Write the rules',
      text: 'We describe in plain words who can do what and what happens when something goes wrong.',
    },
    {
      title: 'Build on proven parts',
      text: 'We use widely reviewed open source components where they exist, and keep our own code small.',
    },
    {
      title: 'Test and attack',
      text: 'We run automated tests, try to break it and use a public test network with no real money.',
    },
    {
      title: 'Audit and launch',
      text: 'An outside firm reviews it, we fix what they find, and you launch with low limits first.',
    },
  ],
  questions: {
    heading: 'Questions about smart contracts',
    items: [
      {
        title: 'Which blockchain should we use?',
        text: 'Ethereum and networks compatible with it have the most tools and wallets. Networks built on top of Ethereum have lower fees. The choice depends on where your users already are.',
      },
      {
        title: 'What affects the cost?',
        text: 'The number of rules, whether the contract holds funds, and the audit. An audit is paid to another company and can be a large part of the budget, so plan for it from the start.',
      },
      {
        title: 'What fees do users pay?',
        text: 'Each action has a network fee that goes to the people who run the network, not to you. It changes with demand. We write contracts to keep it low and show you test figures.',
      },
      {
        title: 'Is this legal in our country?',
        text: 'Rules on tokens and crypto payments differ widely and keep changing. We build the software and do not give legal advice, so speak to a lawyer before you launch.',
      },
    ],
  },
  related: ['web3-development', 'security-testing', 'full-stack-development'],
  closing: {
    heading: 'Have rules to put in code?',
    text: 'Tell us who is involved and what the contract should enforce. We will tell you whether a blockchain is the right tool.',
  },
};
