// Copy for the Services page. It replaces the Strapi text, which named cities Techorphic has
// no confirmed office in and gave client numbers that contradicted the homepage. Icons,
// process steps and technologies still come from Strapi.

/* eslint-disable @typescript-eslint/no-explicit-any */

const block = (text: string) => [{ type: 'paragraph', children: [{ type: 'text', text }] }];

const SERVICES: [title: string, description: string][] = [
  [
    'Custom Web Applications',
    'Portals, dashboards, internal tools and customer-facing platforms, built around how your team works.',
  ],
  [
    'Websites',
    'Fast, mobile-friendly websites that explain what you do and make it easy to get in touch.',
  ],
  [
    'MVP Development',
    'A first working version of your product, small enough to launch early and improve with real user feedback.',
  ],
  [
    'Mobile App Development',
    'iOS and Android apps, including Flutter apps that share one codebase across both.',
  ],
  [
    'Cloud Solutions',
    'Hosting, deployment and monitoring on AWS, Azure or Google Cloud, sized to your traffic and budget.',
  ],
  [
    'AI & Machine Learning',
    'Chatbots, document processing and predictions, added where they save your team or customers time.',
  ],
  [
    'E-commerce Development',
    'Online stores with product management, payments and order handling that your team can run.',
  ],
  [
    'UI/UX Design',
    'Wireframes, prototypes and finished screens, so you can see the product before it is built.',
  ],
];

const REASONS: [title: string, description: string][] = [
  ['Full-cycle support', 'One team from the first plan to launch and support afterwards.'],
  ['Clear communication', 'Clear timelines, regular updates and no jargon.'],
  ['Transparency', 'You see the scope, the cost and the progress at every stage.'],
  ['Custom approach', 'Each product is shaped around your users, goals and budget.'],
];

const INDUSTRIES: Record<string, string> = {
  'Healthcare Solutions': 'Tools that cut paperwork for clinicians and make care easier to manage.',
  'E-commerce & Retail':
    'Online stores and marketplaces that are simple to shop and simple to run.',
  'Financial Services': 'Web and mobile products for payments, reporting and customer accounts.',
  'Education & Learning': 'Learning platforms, exam portals and tools for teachers and students.',
  'Tech Startups':
    'First versions, new features and extra development capacity for growing products.',
};

const HIDDEN_TAGS = ['HIPAA Compliance Consulting'];

export function withServicesCopy(cms: any) {
  const agency = cms?.PremierAgencySection?.[0];
  const solutions = cms?.Solutions;
  const tags: string[] = (solutions?.services_names ?? []).map((tag: any) => tag.services_names);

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
    PremierAgencySection: [
      {
        id: agency?.id ?? 0,
        title: 'WHAT WE BUILD',
        description: block(
          'Pick one service or bring the whole project. We can join at any stage.',
        ),
        cta_button: 'Get a Free Estimation',
        cta_link: '/contact',
        ServiceItem: SERVICES.map(([title, description], id) => ({
          id,
          title,
          description: block(description),
        })),
      },
    ],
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
    Solutions: solutions && {
      ...solutions,
      title: 'INDUSTRIES WE\nBUILD FOR',
      description: 'The kinds of products we design and develop.',
      solution_card: (solutions.solution_card ?? []).map((card: any) => ({
        id: card.id,
        title: card.title?.trim(),
        description: INDUSTRIES[card.title?.trim()] ?? card.description,
        img: card.img,
      })),
      services_names: [...new Set(tags)]
        .filter((name) => !HIDDEN_TAGS.includes(name))
        .map((services_names) => ({ services_names })),
    },
  };
}
