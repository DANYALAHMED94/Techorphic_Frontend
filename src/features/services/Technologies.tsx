'use client';

import Image from 'next/image';
import React from 'react';

interface IconItem {
  id: number;
  icon?: {
    name?: string;
    url: string;
    alternativeText?: string;
    width?: number;
    height?: number;
  };
}

interface TechnologiesProps {
  data: {
    title?: string;
    description?: string;
    tech_icons?: IconItem[];
    bottom_icon?: IconItem[];
    bottom_description?: string;
  };
}

// The icons have no descriptions in Strapi, only file names.
const ICON_NAMES: Record<string, string> = {
  laravel: 'Laravel',
  CodeIgniter: 'CodeIgniter',
  java: 'Java',
  blockchain: 'Blockchain',
  react: 'React',
  ror: 'Ruby on Rails',
  NodeJs: 'Node.js',
  pythone: 'Python',
  android: 'Android',
  apple: 'Apple',
  windows: 'Windows',
  d: 'Django',
  php: 'PHP',
};

const fileName = (item: IconItem) => item.icon?.name?.replace(/\.\w+$/, '') ?? '';

// Strapi holds the Django logo as two files, "d" and "j", which belong together.
const groupIcons = (items: IconItem[]) =>
  items.reduce<IconItem[][]>((groups, item) => {
    const previous = groups.at(-1);
    if (fileName(item) === 'j' && previous && fileName(previous[0]) === 'd') previous.push(item);
    else groups.push([item]);
    return groups;
  }, []);

export default function Technologies({ data }: TechnologiesProps) {
  if (!data) return null;

  const icons = groupIcons(
    [...(data.tech_icons ?? []), ...(data.bottom_icon ?? [])].filter((item) => item.icon?.url),
  );

  return (
    <div
      className="w-full bg-cover bg-center relative px-6 py-16 md:py-24"
      style={{ backgroundImage: "url('/hero-bg-2.svg')" }}
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-[400] font-display mb-4 leading-tight md:whitespace-pre-line">
          {data.title}
        </h2>
        <p className="text-lg md:text-xl lg:text-2xl text-[#041913] max-w-2xl mx-auto leading-relaxed">
          {data.description}
        </p>

        {icons.length > 0 && (
          <ul className="mx-auto my-12 flex max-w-5xl flex-wrap justify-center gap-y-8 md:my-14 md:gap-y-12">
            {icons.map((group) => (
              <li
                key={group[0].id}
                className="flex h-12 w-1/5 items-center justify-center gap-0.5 px-2 md:w-[14.28%]"
              >
                {group.map(({ id, icon }, i) => (
                  <Image
                    key={id}
                    src={icon!.url}
                    alt={i > 0 ? '' : icon!.alternativeText || ICON_NAMES[fileName(group[0])] || ''}
                    width={icon!.width || 60}
                    height={icon!.height || 60}
                    className="max-h-full object-contain"
                  />
                ))}
              </li>
            ))}
          </ul>
        )}

        {data.bottom_description && (
          <p className="text-lg md:text-xl lg:text-2xl text-[#041913] max-w-2xl mx-auto leading-relaxed">
            {data.bottom_description}
          </p>
        )}
      </div>
    </div>
  );
}
