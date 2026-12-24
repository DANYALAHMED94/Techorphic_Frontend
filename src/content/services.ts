// Copy for the Services page. It replaces the Strapi text, which named cities Techorphic has
// no confirmed office in and gave client numbers that contradicted the homepage. Icons,
// technologies and the process steps other than testing still come from Strapi. The service cards
// are the homepage's, from the Strapi homepage entry.

/* eslint-disable @typescript-eslint/no-explicit-any */

const block = (text: string) => [{ type: 'paragraph', children: [{ type: 'text', text }] }];

const REASONS: [title: string, description: string][] = [
  ['Full-cycle support', 'One team from the first plan to launch and support afterwards.'],
  ['Clear communication', 'Clear timelines, regular updates and no jargon.'],
  ['Transparency', 'You see the scope, the cost and the progress at every stage.'],
  ['Custom approach', 'Each product is shaped around your users, goals and budget.'],
];

// The pictures are drawings of example products, not client work. They are in public/sectors,
// named after the key. `image` is the picture's description for screen readers.
export const INDUSTRIES = [
  {
    key: 'healthcare',
    title: 'Healthcare',
    description: 'Tools that cut paperwork for clinicians and make care easier to manage.',
    examples: ['Patient portals', 'Online booking', 'Visit notes'],
    image: 'Example of a clinic schedule on a computer and a visit booking app on a phone',
  },
  {
    key: 'ecommerce',
    title: 'E-commerce & Retail',
    description: 'Online stores and marketplaces that are simple to shop and simple to run.',
    examples: ['Online stores', 'Marketplaces', 'Checkout and payments'],
    image: 'Example of an online store on a computer and its shopping cart on a phone',
  },
  {
    key: 'finance',
    title: 'Financial Services',
    description: 'Web and mobile products for payments, reporting and customer accounts.',
    examples: ['Finance portals', 'Client dashboards', 'Payment apps'],
    image: 'Example of a cash flow dashboard on a computer and a card app on a phone',
  },
  {
    key: 'education',
    title: 'Education & Learning',
    description: 'Learning platforms, exam portals and tools for teachers and students.',
    examples: ['Learning platforms', 'Online exam portals', 'Student apps'],
    image: 'Example of an online biology course on a computer and a quiz on a phone',
  },
  {
    key: 'tech-startups',
    title: 'Tech Startups',
    description:
      'First versions, new features and extra development capacity for growing products.',
    examples: ['MVPs', 'SaaS products', 'Mobile apps'],
    image: 'Example of a sketch becoming the first version of a travel app',
  },
] as const;

// Strapi has a second testing step that repeats the first one. Both are shown as one.
const TESTING_STEP = 'Quality Assurance & Testing';
const REPEATED_TESTING_STEP = 'Automated & manual testing';
const TESTING_ITEMS = [
  'Automated & manual testing',
  'Load & performance testing',
  'Security checks',
  'User experience validation',
];

export function withServicesCopy(cms: any) {
  const process = cms?.web_development_process;

  return {
    ...cms,
    page_title: 'Web, Mobile & Cloud',
    city_name: 'Development',
    intro_paragraph: block(
      'Techorphic works with startups and growing businesses to plan, design and build websites, web apps and mobile apps. Our team is based in Lahore and works with clients worldwide.',
    ),
    highlighted_text: 'simple, or built to scale?',
    second_paragraph: block(
      "Whatever stage you're at, we build what your business needs now and leave room for what comes next.",
    ),
    Why_us: {
      ...cms?.Why_us,
      title: 'WHY TECHORPHIC?',
      subtitle: 'A development partner, not just a supplier',
      description: 'What working with us looks like:',
      cards: REASONS.map(([card_title, card_description], i) => ({
        id: i,
        ...cms?.Why_us?.cards?.[i],
        card_title,
        card_description,
      })),
    },
    web_development_process: process && {
      ...process,
      steps: (process.steps ?? [])
        .filter((step: any) => step.title?.trim() !== REPEATED_TESTING_STEP)
        .map((step: any) =>
          step.title?.trim() === TESTING_STEP
            ? { ...step, items: TESTING_ITEMS.map((item_names, id) => ({ id, item_names })) }
            : step,
        ),
    },
  };
}
