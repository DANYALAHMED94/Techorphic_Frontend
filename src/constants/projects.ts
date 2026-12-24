// The projects shown in "Some of our work" on the homepage and the Services page.
// The single service pages (content/service-pages) also use entries from here, by key.
//
// This list is the only source for that section: pictures, texts and links are not read from
// Strapi. To add a project, put its picture in public/projects (1600 x 1000) and add an entry
// here. When you change a picture, give it a new file name, because pictures are cached by name.
// The first two projects get the large cards, and the first five show before "Show all".

export type ProjectLinkKind = 'website' | 'appstore' | 'playstore' | 'pdf';

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface Project {
  key: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  // One line on the card. The popup shows `summary`.
  blurb: string;
  platforms: string[];
  tagline?: string;
  summary: string[];
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
  screenshots?: string[];
}

const appStoreShot = (path: string) =>
  `https://is1-ssl.mzstatic.com/image/thumb/${path}/600x0w.webp`;

// public/projects/<key>-1.webp, <key>-2.webp and so on
const screens = (key: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/projects/${key}-${i + 1}.webp`);

export const PROJECT_DETAILS: Project[] = [
  {
    key: 'hoyaal',
    title: 'Hoyaal',
    category: 'Travel · Hotels',
    image: '/projects/hoyaal.webp',
    alt: 'The Hoyaal hotel booking website on a computer and on a phone',
    blurb: 'Hotel booking across Somalia and Ethiopia.',
    platforms: ['Web', 'Android', 'Dashboards'],
    summary: [
      'Hoyaal is a hotel booking service for Somalia and Ethiopia. Guests compare hotels, see the full price before they pay and book in minutes.',
      'We built the guest app, a dashboard for hotels and a dashboard for the company’s own staff.',
    ],
    highlights: [
      'Hotel search by location, dates and rooms',
      'Full price shown before payment',
      'English and Somali',
      'Separate dashboards for hotels and staff',
    ],
    tech: [],
    links: [{ kind: 'website', label: 'Visit website', href: 'https://www.hoyaal.com/' }],
  },
  {
    key: 'indie',
    title: 'Indie Films R Us',
    category: 'Entertainment · Streaming',
    image: '/projects/indie-films.webp',
    alt: 'Two screens of the Indie Films R Us app: the home screen and this week’s top films',
    blurb: 'A pay-per-film streaming service for independent cinema.',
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
    key: 'refocused',
    title: 'Refocused',
    category: 'Education',
    image: '/projects/refocused.webp',
    alt: 'The Refocused website, with the heading Practical SEMH interventions',
    blurb: 'Social, emotional and mental health support for UK schools.',
    platforms: ['Web'],
    summary: [
      'Refocused helps UK schools support pupils’ social, emotional and mental health. Schools get ready-to-use programmes, and a platform that tracks pupils’ progress.',
    ],
    highlights: [
      'Ready-to-use programmes for schools',
      'Pupil booklets and staff guidance',
      'Progress tracking',
    ],
    tech: [],
    links: [{ kind: 'website', label: 'Visit website', href: 'https://www.refocused.uk/' }],
  },
  {
    key: 'heydividend',
    title: 'HeyDividend',
    category: 'Finance · AI',
    image: '/projects/heydividend.webp',
    alt: 'Two screens of the HeyDividend app: a podcast briefing and a portfolio',
    blurb: 'Tracks dividend income, with an AI assistant.',
    platforms: ['iOS'],
    summary: [
      'HeyDividend is an app for people who invest for dividend income. It shows what a portfolio pays and when, and an AI assistant answers questions about it.',
    ],
    highlights: [
      'Portfolio value and annual income in one view',
      'Calendar of dividend dates',
      'Risk checks on funds',
      'AI assistant that answers questions about the portfolio',
      'Spoken daily briefing',
    ],
    tech: [],
    links: [
      {
        kind: 'appstore',
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/heydividend/id6761496728',
      },
    ],
    screenshots: screens('heydividend', 4),
  },
  {
    key: 'shifakom',
    title: 'Shifakom',
    category: 'Healthcare',
    image: '/projects/shifakom.webp',
    alt: 'Three screens of the Shifakom app: the doctor’s home screen, a video visit and an appointment',
    blurb: 'Connects clinics, volunteer doctors and patients.',
    platforms: ['iOS', 'Android'],
    summary: [
      'Shifakom is a free app that connects clinics, volunteer doctors and patients. It handles appointments, patient records and video visits.',
    ],
    highlights: [
      'Video visits',
      'Appointments and patient records',
      'Doctors set their own hours',
      'Separate access for doctors, clinics and assistants',
    ],
    tech: [],
    links: [
      {
        kind: 'appstore',
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/shifakom/id6757705131',
      },
      {
        kind: 'playstore',
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=techorphic.com.shifa_app',
      },
    ],
    screenshots: screens('shifakom', 4),
  },
  {
    key: 'owensboro',
    title: 'The Owensboro App',
    category: 'Community · Lifestyle',
    image: '/projects/owensboro.webp',
    alt: 'Three pictures of The Owensboro App, with its events and groups screens and the city at night',
    blurb: 'Events, businesses and groups for one city, in one app.',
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
  },
  {
    key: 'pathzi',
    title: 'Pathzi',
    category: 'Education · Careers',
    image: '/projects/pathzi.webp',
    alt: 'Three screens of the Pathzi app: a career profile, the swipe screen and a career plan',
    blurb: 'Careers UK students can swipe through, with a plan for each.',
    platforms: ['iOS', 'Android'],
    summary: [
      'Pathzi is a careers app for UK students. They swipe through careers, compare the routes in and get a step-by-step plan.',
    ],
    highlights: [
      'Swipe through careers and save the ones that fit',
      'Salary, hours and skills for each career',
      'Step-by-step plan for every route in',
      'Jobs, courses and apprenticeships nearby',
    ],
    tech: [],
    links: [
      { kind: 'website', label: 'Visit website', href: 'https://pathzi.co.uk/' },
      {
        kind: 'appstore',
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/pathzi/id6758307107',
      },
      {
        kind: 'playstore',
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.pathzi.app',
      },
    ],
    screenshots: screens('pathzi', 4),
  },
  {
    key: 'otolet',
    title: 'OTO~Let',
    category: 'Property · Real estate',
    image: '/projects/otolet.webp',
    alt: 'The OTO~Let website, with the heading Tenant Screening Made Easy',
    blurb: 'Tenant screening for landlords in South Africa.',
    platforms: ['Web'],
    summary: [
      'OTO~Let is a tenant screening platform for landlords and organisations in South Africa. It helps them check tenants and prevent rental fraud.',
    ],
    highlights: [
      'Tenant applications in one place',
      'A risk score for each applicant',
      'Helps prevent rental fraud',
    ],
    tech: [],
    links: [{ kind: 'website', label: 'Visit website', href: 'https://otolet.africa/' }],
  },
  {
    key: 'yora-score',
    title: 'Yora Score',
    category: 'Sports · Live data',
    image: '/projects/yora-score.webp',
    alt: 'Three screens of the Yora Score app: competitions, live matches and match events',
    blurb: 'Live football scores, line-ups, statistics and news.',
    platforms: ['Android'],
    summary: [
      'Yora Score is a football app with live scores, match schedules, line-ups, statistics and news from teams and leagues around the world.',
    ],
    highlights: [
      'Live scores and match events',
      'Line-ups and match statistics',
      'Match schedules and football news',
    ],
    tech: [],
    links: [
      { kind: 'website', label: 'Visit website', href: 'https://www.yorascore.pro/' },
      {
        kind: 'playstore',
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=pro.yorascore.app',
      },
    ],
    screenshots: screens('yora-score', 4),
  },
  {
    key: 'gruwp',
    title: 'Gruwp',
    category: 'Healthcare · SaaS',
    image: '/projects/gruwp.webp',
    alt: 'The Gruwp logo',
    blurb: 'Automated notes and goal tracking for therapists.',
    platforms: ['Web'],
    tagline: 'Less paperwork, more time with clients.',
    summary: [
      'Gruwp is a therapy platform built for clinicians. It automates SOAP notes, tracks client goals and keeps communication in one place, cutting the admin work that sits around every session.',
    ],
    highlights: [
      'Automated SOAP note generation',
      'Client goal tracking across sessions',
      'Secure clinician and client communication',
    ],
    tech: [],
    links: [],
  },
  {
    key: 'papa-score',
    title: 'Papa Score',
    category: 'Sports · Live data',
    image: '/projects/papa-score.webp',
    alt: 'The Papa Score logo',
    blurb: 'Live scores, statistics and highlights for football fans.',
    platforms: ['Mobile'],
    summary: [
      'Papa Score keeps football fans connected in real time with live scores, match updates, statistics and highlights.',
    ],
    highlights: ['Live scores and match updates', 'Team and match statistics', 'Match highlights'],
    tech: [],
    links: [],
  },
];
