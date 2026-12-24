import type { ReactNode } from 'react';

// A blog post kept in the code. Posts in Strapi are shown next to these.
// State only what can be checked: link the source of every outside fact, and do not add client
// results, prices or quotes that Techorphic has not confirmed.
export interface BlogPost {
  slug: string;
  title: string;
  // Shown in search results and on the blog page. Keep it under about 155 characters.
  description: string;
  category: string;
  // YYYY-MM-DD. Set `updated` when the text changes in a way readers should know about.
  date: string;
  updated?: string;
  // 1600 x 900, in public/blog. Give a changed picture a new file name, because pictures are cached.
  image: string;
  imageAlt: string;
  readMinutes: number;
  // Slug of the service page linked at the end. That page links back to the post.
  service: string;
  intro: ReactNode;
  // Each section is listed under "In this article". `id` is its address, as in /blogs/post#id.
  sections: { id: string; heading: string; body: ReactNode }[];
}
