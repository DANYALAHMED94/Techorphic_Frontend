// Project details shown in the "Our Work in Action" popup on the homepage.
//
// The card images and one-line descriptions come from Strapi (homepage →
// case_studie → case_studie_Image). Strapi has no fields for links, highlights
// or tech stack, so those live here and are matched to a Strapi card by `match`
// (tested against the card's image URL and its Strapi description).
// Projects with `standalone: true` are not in Strapi and are added as extra cards.

export type ProjectLinkKind = 'website' | 'appstore' | 'playstore' | 'pdf';

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface ProjectDetail {
  key: string;
  match: RegExp;
  title: string;
  category: string;
  platforms: string[];
  tagline?: string;
  summary: string[];
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
  screenshots?: string[];
  standalone?: {
    logo: string;
    accent: string;
  };
}

const appStoreShot = (path: string) =>
  `https://is1-ssl.mzstatic.com/image/thumb/${path}/600x0w.webp`;

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    key: 'gruwp',
    match: /gruwp/i,
    title: 'Gruwp',
    category: 'Healthcare · SaaS',
    platforms: ['Web'],
    tagline: 'Less paperwork, more time with clients.',
    summary: [
      'Gruwp is a HIPAA-compliant therapy platform built for clinicians. It automates SOAP notes, tracks client goals and keeps communication in one place, cutting the admin work that sits around every session.',
    ],
    highlights: [
      'Automated SOAP note generation',
      'Client goal tracking across sessions',
      'Secure clinician and client communication',
      'Built around HIPAA compliance requirements',
    ],
    tech: [],
    links: [],
  },
  {
    key: 'iep',
    match: /\biep\b|\/iep_/i,
    title: 'IEP',
    category: 'Education',
    platforms: [],
    // The Strapi text for this card describes Preply, not this project, so it
    // is not shown. Add the real summary here.
    summary: [],
    highlights: [],
    tech: [],
    links: [],
  },
  {
    key: 'football',
    match: /football_/i,
    title: 'Football App',
    category: 'Sports · Live data',
    platforms: ['Mobile'],
    summary: [
      'A football app that gives fans live scores, match statistics and real-time updates for the games they follow.',
    ],
    highlights: ['Live scores', 'Match statistics', 'Real-time match updates'],
    tech: [],
    links: [],
  },
  {
    key: 'indie',
    match: /indie/i,
    title: 'Indie Films R Us',
    category: 'Entertainment · Streaming',
    platforms: ['iOS', 'Web', 'Admin dashboard'],
    tagline: 'All indie, all the time.',
    summary: [
      'Indie Films R Us is a streaming platform for independent film. Filmmakers upload their work, and audiences rent and watch everything from micro shorts to full-length features that rarely reach cinemas.',
      'We built the full product: the mobile app, the website, the producer and admin dashboard, and the backend that processes and streams the video.',
    ],
    highlights: [
      'Streaming catalogue from micro shorts to feature films',
      'Pay-per-film rentals and bundle packages, with in-app purchase on iOS',
      'Producer portal with an admin review and approval workflow',
      'Automatic video conversion and CDN delivery for smooth playback',
      'Revenue reporting and producer payout tracking for admins',
    ],
    tech: [
      'Flutter',
      'Next.js',
      'Node.js',
      'Express',
      'MongoDB',
      'AWS MediaConvert',
      'CloudFront',
      'Stripe',
    ],
    links: [
      { kind: 'website', label: 'Visit website', href: 'https://indiefilmsrus.com' },
      {
        kind: 'appstore',
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/indie-films-r-us/id6739507017',
      },
    ],
    screenshots: [
      appStoreShot(
        'PurpleSource211/v4/86/c1/3b/86c13b6c-ef2e-ca91-3d66-5e7185a254eb/Group_427320886__U00281_U0029.jpg',
      ),
      appStoreShot(
        'PurpleSource211/v4/9a/a4/fa/9aa4fa93-aaf3-f61c-8117-3e0b7040594a/Group_427320889__U00281_U0029.jpg',
      ),
      appStoreShot(
        'PurpleSource211/v4/5f/f3/62/5ff36283-4c15-b69f-3b49-60d3c1eb8edb/Group_427320887__U00281_U0029.jpg',
      ),
      appStoreShot(
        'PurpleSource221/v4/8c/38/99/8c389916-7c9b-90f0-d9dd-1b7a279e93c4/Group_427320890__U00282_U0029.jpg',
      ),
    ],
  },
  {
    key: 'papa-score',
    match: /papa/i,
    title: 'Papa Score',
    category: 'Sports · Live data',
    platforms: ['Mobile'],
    summary: [
      'Papa Score keeps football fans connected in real time with live scores, match updates, statistics and highlights.',
    ],
    highlights: ['Live scores and match updates', 'Team and match statistics', 'Match highlights'],
    tech: [],
    links: [],
  },
  {
    key: 'owensboro',
    match: /owensboro/i,
    title: 'The Owensboro App',
    category: 'Community · Lifestyle',
    platforms: ['iOS', 'Android', 'Admin panel'],
    tagline: 'Everything happening in Owensboro, in one app.',
    summary: [
      'The Owensboro App brings the city of Owensboro, Kentucky together in one place. Residents discover local events, find and review homegrown businesses, and meet neighbours through groups, chats and meetups.',
      'We designed and built the iOS and Android apps, the premium membership, and the admin panel the team uses to run the community.',
    ],
    highlights: [
      'Local events and entertainment guide',
      'Business listings with reviews',
      'Groups, direct messages, friends and meetups',
      'Social Score leaderboard, challenges and games',
      'Premium membership through in-app subscriptions',
      'Admin panel for moderation and content',
    ],
    tech: ['Flutter', 'Firebase', 'Cloud Firestore', 'Cloud Functions', 'RevenueCat', 'Next.js'],
    links: [
      { kind: 'website', label: 'Visit website', href: 'https://theowensboroapp.com' },
      {
        kind: 'appstore',
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/the-owensboro-app/id6753979431',
      },
      {
        kind: 'playstore',
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.techorphic.TheOwensboroApp',
      },
    ],
    screenshots: [
      appStoreShot(
        'PurpleSource221/v4/ee/1c/58/ee1c5828-d382-9443-b57b-6a5851a87f0a/New_App_Store_Banners_-_1.png',
      ),
      appStoreShot(
        'PurpleSource211/v4/4b/58/74/4b587453-7c07-5c09-9d11-2f37454bcc62/New_App_Store_Banners_-_2.png',
      ),
      appStoreShot(
        'PurpleSource211/v4/c5/7a/ae/c57aae5a-3a15-c892-77b4-05831a718ea1/New_App_Store_Banners_-_3.png',
      ),
    ],
    standalone: {
      logo: '/projects/owensboro-logo.png',
      accent: '#1f8a83',
    },
  },
];
