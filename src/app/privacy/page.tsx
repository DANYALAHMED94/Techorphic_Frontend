import Navbar from '@/features/landing/nav/Navbar';
import { pageMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What information the Techorphic website collects, why we collect it and how to have it removed.',
  path: '/privacy',
});

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'What we collect',
    paragraphs: [
      'When you send the contact form we receive your name, email address and message. If you choose to share them, we also receive your company name, the services you are interested in, your budget, when you would like to start and how you heard about us.',
      'Before you start a chat with our assistant we ask for your name, email address and phone number. They are sent to our team straight away, even if you leave without writing a message. We also receive the messages you type and the answers you get.',
      'Our servers also see your IP address when you send the form or a chat message. We use it briefly to block spam and repeated submissions.',
    ],
  },
  {
    heading: 'Why we collect it',
    paragraphs: [
      'We use your details to reply to you by email or phone, understand your project and prepare an estimate. We do not sell your details.',
    ],
  },
  {
    heading: 'Where it goes',
    paragraphs: [
      'Your enquiry is emailed to our team and saved in the content system that runs this website. The companies that provide our website hosting, email and content system process it on our behalf.',
      'Chat messages are answered by an AI model from Anthropic, which processes them on our behalf and may keep them for a limited time. The conversation is emailed to our team with your contact details, or saved with our enquiries if the email fails. Our team may read it to follow up and to improve the answers. Please do not share passwords, payment details or other sensitive information in the chat.',
      'If you book a call, you do that on Calendly, which has its own privacy policy. Some images on this site load from Cloudinary and Apple, whose servers see your IP address when they do.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    paragraphs: [
      'This website uses Google Analytics and Vercel Web Analytics to understand how visitors use it. Google Analytics sets cookies and sends Google information such as the pages you visit and your device and browser type.',
      'Vercel Web Analytics does not use third-party cookies. It records the pages visited, the site you came from, your approximate location, and your device and browser type.',
      'You can block or delete cookies in your browser settings.',
    ],
  },
  {
    heading: 'How long we keep it, and your choices',
    paragraphs: [
      'We keep enquiries for as long as we need them to reply to you and manage any project that follows. You can ask us at any time to show you, correct or delete the details we hold about you.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div
      className="min-h-[100vh] w-full bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <div className="relative z-10">
        <Navbar />
      </div>
      <article className="mx-auto max-w-3xl px-6 py-16 text-lg leading-relaxed text-black">
        <h1 className="font-display mb-4 text-4xl md:text-5xl">Privacy Policy</h1>
        <p className="text-[#404040]">Last updated: 25 December 2026</p>
        {SECTIONS.map(({ heading, paragraphs }) => (
          <section key={heading} className="mt-10">
            <h2 className="mb-3 text-2xl font-bold">{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text} className="mb-4">
                {text}
              </p>
            ))}
          </section>
        ))}
        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-bold">Contact</h2>
          <p>
            Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
              {CONTACT_EMAIL}
            </a>{' '}
            with any question or request about your information.
          </p>
        </section>
      </article>
    </div>
  );
}
