import { notFound } from 'next/navigation';

// The site and the admin panel have separate root layouts, so an address that matches no page has
// no layout of its own. This shows the 404 page inside the site's layout.
export default function UnknownPage() {
  notFound();
}
