import type { ServicePage } from './types';

export const web3: ServicePage = {
  slug: 'web3-development',
  name: 'Web3 and DeFi Development',
  description:
    'Wallet sign-in, crypto payments, NFT marketplaces and DeFi apps. See what each involves, the rules to check first, and get an estimate.',
  intro:
    'We build the websites and apps around a blockchain: wallet sign-in, crypto payments, NFT marketplaces and screens for DeFi services.',
  builds: {
    heading: 'What we can build',
    items: [
      {
        title: 'Web3 integration',
        text: 'Wallet sign-in and blockchain data added to a website or app you already have.',
      },
      {
        title: 'NFT marketplaces',
        text: 'Listing, buying and selling, with images, ownership history and creator payments.',
      },
      {
        title: 'DeFi apps',
        text: 'Clear screens for lending, swapping or staking, connected to smart contracts.',
      },
      {
        title: 'Cryptocurrency payments',
        text: 'Checkout in crypto through a payment provider, with conversion to normal currency if you want it.',
      },
      {
        title: 'Dashboards',
        text: 'Balances, activity and contract events shown in a form people can understand.',
      },
    ],
  },
  fit: {
    heading: 'Does your product need Web3?',
    goodHeading: 'It can make sense when',
    good: [
      'Your users already hold crypto and expect to use their own wallet.',
      'People should be able to take what they own to another service.',
      'You are adding a feature to an existing blockchain project.',
    ],
    otherHeading: 'Leave it out when',
    other: [
      'Your customers have never used a wallet. Many will leave at that step.',
      'Card payments and normal accounts already do the job.',
      'The plan depends on a token going up in value.',
    ],
  },
  guide: {
    heading: 'What to settle before you build',
    intro: 'The code is rarely what stops these projects. These questions are.',
    items: [
      {
        title: 'Licences and law',
        text: 'Exchanging, holding or lending crypto for others needs a licence in many countries. Ask a lawyer before you pay for development.',
      },
      {
        title: 'App store rules',
        text: 'Apple and Google both have extra rules for crypto apps. Some features are allowed only for registered companies or licensed exchanges, so a website may be the safer start.',
      },
      {
        title: 'Who holds the keys',
        text: 'If users keep their own keys, a lost key means lost funds. If you hold them, you become a target and may need a licence.',
      },
      {
        title: 'Where the images live',
        text: 'An NFT usually stores a link, not the picture. If that link stops working, buyers are left with nothing to show.',
      },
      {
        title: 'Clear warnings',
        text: 'People should see the fee, the amount and what they are agreeing to before they sign. Transactions cannot be reversed.',
      },
    ],
  },
  steps: [
    {
      title: 'Question the idea',
      text: 'We ask what the blockchain adds, and say so if the answer is nothing.',
    },
    {
      title: 'Design the hard moments',
      text: 'Connecting a wallet, waiting for a transaction and a failed payment get designed first.',
    },
    {
      title: 'Build on a test network',
      text: 'You and your testers use the full product with play money.',
    },
    {
      title: 'Audit and open slowly',
      text: 'Contracts are reviewed by an outside firm, and you start with small limits.',
    },
  ],
  questions: {
    heading: 'Questions about Web3 projects',
    items: [
      {
        title: 'Can users sign up without a wallet?',
        text: 'Yes. Some services create a wallet behind an email login. It is easier for newcomers, but someone else helps to look after the key, and users should be told that.',
      },
      {
        title: 'How much does an NFT marketplace cost?',
        text: 'Using existing, reviewed contracts keeps it lower. Your own contracts, auctions and support for several networks raise it, and so does the outside audit. Tell us what you need and we will estimate each part.',
      },
      {
        title: 'Can we take crypto and receive normal money?',
        text: 'Some payment providers do this in certain countries. We check which ones accept your type of business before building anything.',
      },
      {
        title: 'Do you give investment or legal advice?',
        text: 'No. We build software. We do not advise on tokens, prices or regulation, and we do not promote coins.',
      },
    ],
  },
  related: ['smart-contract-development', 'react-nextjs-development', 'security-testing'],
  closing: {
    heading: 'Planning a Web3 product?',
    text: 'Tell us who it is for and which network you have in mind. We will reply with questions and an estimate.',
  },
};
