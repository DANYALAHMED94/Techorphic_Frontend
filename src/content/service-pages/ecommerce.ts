import type { ServicePage } from './types';

export const ecommerce: ServicePage = {
  slug: 'ecommerce-development',
  name: 'E-commerce Development',
  description:
    'Online stores with product management, payments and order handling your team can run. Compare Shopify, WooCommerce and custom builds.',
  intro:
    'We build online stores that are simple to shop and simple to run, with product management, payments and order handling in one place.',
  builds: {
    heading: 'What we can build',
    items: [
      {
        title: 'Online stores',
        text: 'Product pages, search, basket and checkout that work well on a phone.',
      },
      {
        title: 'Marketplaces',
        text: 'Several sellers on one site, with their own products, orders and payouts.',
      },
      {
        title: 'Payments',
        text: 'Cards, wallets and local payment methods through providers such as Stripe.',
      },
      {
        title: 'Orders and stock',
        text: 'A dashboard for orders, refunds, stock levels and discounts.',
      },
      {
        title: 'Connections',
        text: 'Links to your accounting, delivery and email tools, so nobody types an order twice.',
      },
      {
        title: 'Moves between platforms',
        text: 'Products, customers and page addresses carried from your old store to the new one.',
      },
    ],
  },
  fit: {
    heading: 'Do you need a custom store?',
    goodHeading: 'A custom build makes sense when',
    good: [
      'You sell in an unusual way, such as rentals, made-to-order products or prices agreed per customer.',
      'Several sellers share the store and each has to be paid.',
      'The store is part of a larger product with accounts, content or a mobile app.',
    ],
    otherHeading: 'Use a ready-made platform when',
    other: [
      'You sell a normal range of products at fixed prices.',
      'You want to open within weeks and test demand.',
      'Nobody will maintain custom software after launch.',
    ],
  },
  guide: {
    heading: 'Shopify, WooCommerce or custom?',
    intro:
      'The platform decides your running costs and what you can change later. This is how they compare.',
    items: [
      {
        title: 'Shopify',
        text: 'The company behind it runs the hosting, security and checkout. You pay a monthly fee, and often more for add-ons. Changes to the checkout are limited.',
      },
      {
        title: 'WooCommerce',
        text: 'A free shop plugin for WordPress. You control everything, and you also look after hosting, updates and security.',
      },
      {
        title: 'Custom store',
        text: 'Built around how you sell. It costs more at the start and needs maintenance, but there are no limits set by a platform.',
      },
      {
        title: 'A mix',
        text: 'Shopify can handle products and checkout behind a custom storefront. This suits brands that want their own design without building payments.',
      },
    ],
  },
  steps: [
    {
      title: 'Follow an order',
      text: 'We trace one order from click to delivery and refund, and note who does what.',
    },
    {
      title: 'Choose and design',
      text: 'We recommend a platform, then design the product page and checkout first.',
    },
    {
      title: 'Build and test',
      text: 'You place test orders, refund them and try to break the discounts.',
    },
    {
      title: 'Open and improve',
      text: 'We help you go live at a quiet time, then look at where shoppers leave.',
    },
  ],
  questions: {
    heading: 'Questions about online stores',
    items: [
      {
        title: 'What affects the cost of an online store?',
        text: 'The platform, the number of product types and options, and the systems it connects to. Moving an old store adds work, mostly in cleaning up product data. Tell us what you sell and we will send an estimate.',
      },
      {
        title: 'Is it safe to take card payments?',
        text: 'Yes, if card details never touch your server. We use the payment provider’s own checkout or card fields, so the sensitive part stays with them.',
      },
      {
        title: 'Will we lose search traffic if we change platform?',
        text: 'You can if page addresses change without redirects. We list the old addresses, redirect each one and keep the product text that already brings visitors.',
      },
      {
        title: 'Can we manage products ourselves?',
        text: 'Yes. You can add products, change prices and stock, and run discounts without a developer.',
      },
    ],
  },
  related: ['full-stack-development', 'react-nextjs-development', 'ui-design'],
  closing: {
    heading: 'Ready to sell online?',
    text: 'Tell us what you sell and how orders work today. We will reply with questions and an estimate.',
  },
};
