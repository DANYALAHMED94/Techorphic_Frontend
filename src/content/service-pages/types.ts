// Copy for one service page. Every page uses the layout in features/services/ServiceLanding.tsx.
// State only what the site or the client has confirmed. Leave out prices, team size,
// certifications and results until they are.

export type Item = { title: string; text: string };

// `source` links the page an outside fact comes from.
export type GuideItem = Item & { source?: { label: string; href: string } };

// A project from constants/projects.ts. `summary` and `highlights` replace the project's own
// text where a page is about one part of it.
export interface ProjectRef {
  key: string;
  summary?: string;
  highlights?: string[];
}

export interface ServicePage {
  slug: string;
  // Used for the main heading and the browser title.
  name: string;
  // The description shown in search results.
  description: string;
  intro: string;
  // Leave out when the site has no project to show for this service.
  work?: {
    heading: string;
    linkLabel: string;
    projects: ProjectRef[];
    note?: string;
    // Key of the project whose app store screenshots are shown.
    screenshots?: string;
  };
  builds: { heading: string; items: Item[] };
  fit: {
    heading: string;
    goodHeading: string;
    good: string[];
    otherHeading: string;
    other: string[];
  };
  guide?: { heading: string; intro: string; items: GuideItem[] };
  steps: Item[];
  questions: { heading: string; items: Item[] };
  // Slugs of other service pages.
  related: string[];
  closing: { heading: string; text: string };
}
