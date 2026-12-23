import Navbar from '@/features/landing/nav/Navbar';
import ContactForm from '@/features/contact/ContactForm';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Tell Techorphic about your website, web app or mobile app project and get a free audit. Send the form or book a 30-minute call.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div
      className="min-h-[100vh] w-full bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <div className="relative z-10">
        <Navbar />
      </div>
      <ContactForm />
    </div>
  );
}
