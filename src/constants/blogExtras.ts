// What Strapi does not hold for its two blog posts: a category, a picture of their own (both use
// the same stock photo there) and the service page linked at the end. Keyed by post slug.
// Posts that are not listed use their Strapi thumbnail and show no category or link.
export const BLOG_EXTRAS: Record<
  string,
  { category: string; image: string; imageAlt: string; service: string }
> = {
  'react-performance-secrets': {
    category: 'React',
    image: '/blog/react-performance-secrets.jpg',
    imageAlt: 'A React symbol beside a speed dial',
    service: 'react-nextjs-development',
  },
  'mastering-state-management-react': {
    category: 'React',
    image: '/blog/mastering-state-management-react.jpg',
    imageAlt: 'One shared store passing its state to several components',
    service: 'react-nextjs-development',
  },
};
