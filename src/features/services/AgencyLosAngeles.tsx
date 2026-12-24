import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';

interface ServiceItem {
  id: number;
  title: string;
  description: BlocksContent;
  links?: { href: string; name: string }[];
}

interface PremierAgencySection {
  id: number;
  title: string;
  description: BlocksContent;
  cta_button: string;
  cta_link: string;
  ServiceItem: ServiceItem[];
}

export default function AgencyLosAngeles({ data }: { data: PremierAgencySection[] }) {
  const section = data[0];
  if (!section) return null;

  return (
    <section className="bg-black px-6 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-14">
          <h2 className="mb-4 font-display text-3xl md:text-4xl lg:text-5xl">{section.title}</h2>
          <div className="mx-auto max-w-5xl text-lg leading-relaxed text-gray-300 md:text-xl">
            <BlocksRenderer content={section.description} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {section.ServiceItem.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl border border-[#00FFBC] p-6 text-[#00FFBC] md:p-8"
            >
              <h3 className="mb-3 text-2xl font-bold leading-tight md:mb-4">{service.title}</h3>
              <div className="text-base leading-relaxed md:text-lg">
                <BlocksRenderer content={service.description} />
              </div>

              {service.links && service.links.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {service.links.map(({ href, name }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group/link rounded-sm text-base font-medium text-[#00FFBC] underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00FFBC]"
                      >
                        {name.slice(0, name.lastIndexOf(' ') + 1)}
                        {/* Keeps the arrow on the same line as the last word. */}
                        <span className="whitespace-nowrap">
                          {name.slice(name.lastIndexOf(' ') + 1)}
                          <ArrowRight
                            aria-hidden
                            className="ml-2 inline h-4 w-4 transition-transform group-hover/link:translate-x-1"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center md:mt-14">
          <Link
            href={section.cta_link}
            className="inline-block rounded-[16px] bg-[#00FFBC] px-12 py-3 text-xl text-black transition hover:bg-[#00E2A6]"
          >
            {section.cta_button}
          </Link>
        </div>
      </div>
    </section>
  );
}
