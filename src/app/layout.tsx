import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import FAQsSection from '@/features/landing/FAQsSection/FAQsSection';
import ClientTestimonials from '@/features/landing/testimonials/ClientTestimonials';
import Footer from '@/features/landing/footer/footer';
import ChatWidget from '@/features/chat/ChatWidget';
import { fetchHomepage } from '@/lib/api';
import MotionProvider from '@/components/custom/MotionProvider';
import { BASE_URL } from '@/lib/seo';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const GTM_ID = 'GTM-MGWMKVP5';

// Google's snippet for this container. It belongs here only: every page uses this layout, and
// Google allows one tag per page.
const GOOGLE_TAG = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: 'Techorphic | Software Development', template: '%s | Techorphic' },
  description: 'Techorphic — Scalable Software Development Services',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetched once on the server (deduped via cache() with the page-level fetch),
  // so the global sections render in the initial HTML — no empty -> populated
  // flicker after hydration.
  const data = await fetchHomepage();

  const footerData = data?.Footer?.[0] ?? null;
  const faqSection = data?.FAQSection?.[0] ?? null;
  const faqData = faqSection?.faqitem ?? [];
  const faqTitle = faqSection?.title ?? 'FAQS';

  // Pages are built ahead of time, so adding or removing the key takes effect with a new deploy.
  const chatEnabled = Boolean(process.env.ANTHROPIC_API_KEY);

  return (
    <html lang="en">
      <head>
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <MotionProvider>
          <main>
            {children}
            <ClientTestimonials />
            <FAQsSection faqs={faqData} title={faqTitle} />
          </main>
          {/* Strapi still holds the old address, phone and email, so only these fields are sent. */}
          <Footer
            footer={
              footerData && {
                company_name: footerData.company_name,
                description: footerData.description,
              }
            }
            aboveChat={chatEnabled}
          />
          {chatEnabled && <ChatWidget />}
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
