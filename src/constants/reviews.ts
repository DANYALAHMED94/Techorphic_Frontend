// Client reviews shown above the FAQs on every page. Add only real reviews, word for word,
// that the client has agreed to publish.

export interface Review {
  text: string;
  name: string;
  role: string;
  photo: string;
}

export const REVIEWS: Review[] = [
  {
    text: "They took it all the way from an idea to a finished product. What impressed me most was the development speed, and that didn't come at the cost of quality.",
    name: 'Tom Moon',
    role: 'Director of Programme Delivery and Partnerships, Refocused',
    photo: '/reviews/tom-moon.webp',
  },
  {
    text: 'It was not an easy project, and they did a really good job. They are flexible, they listen to your needs, and they suggest possible alternatives. I would definitely recommend the entire team.',
    name: 'Francesco',
    role: 'Founder, Veterinario Vicino a Me',
    photo: '/reviews/francesco.webp',
  },
];
