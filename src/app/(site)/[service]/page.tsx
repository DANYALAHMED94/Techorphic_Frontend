import { notFound } from 'next/navigation';
import ServiceLanding from '@/features/services/ServiceLanding';
import { LANDING_PAGES, servicePage } from '@/content/service-pages';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ service: string }> };

// Only the pages listed in content/service-pages exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map(({ slug }) => ({ service: slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = servicePage((await params).service);
  if (!page) notFound();
  return pageMetadata({
    title: page.name,
    description: page.description,
    path: `/${page.slug}`,
  });
}

export default async function ServiceRoute({ params }: Props) {
  const page = servicePage((await params).service);
  if (!page) notFound();
  return <ServiceLanding page={page} />;
}
