// Client reviews shown above the FAQs on every page. Add only real reviews, word for word,
// that the client has agreed to publish.

export interface Review {
  text: string;
  name: string;
  role: string;
  // Leave out when the client has not sent one. Their initial is shown instead.
  photo?: string;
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
  {
    text: "Techorphic built our complete hotel booking platform: the guest mobile app for Android and iOS, the Hotel Admin web dashboard, and the Super Admin dashboard with Owner and Operations access levels. It was a big project with many moving parts, including Mobile Money and online payments, Pay at Hotel, a wallet and reward points, real-time availability with manual bookings, and live chat with in-app voice calls. The team handled all of it well.\n\nThey understood our requirements quickly, communicated clearly throughout, and delivered a stable, production-ready system. They were professional, responsive, and always willing to help when we needed changes. I'd recommend Techorphic to anyone looking to build a full-scale platform and would happily work with them again",
    name: 'Abdul Wahab',
    role: 'Founder, Hoyaal',
  },
  {
    text: 'I had an idea for an application that I wanted to create so I reached out to Asim, he did a great job and stayed in communication with me the entire process. His help was greatly appreciated and I couldn’t have completed this project without him. I am going to continue using him for future projects and I will refer him to anyone in need of his work. Highly recommended for anyone looking for good work and good communication.',
    name: 'Javier',
    role: 'Owner, The Owensboro App',
  },
];
