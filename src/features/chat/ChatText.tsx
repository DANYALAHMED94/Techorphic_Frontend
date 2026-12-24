import type { ReactNode } from 'react';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/site';

const TOKEN = new RegExp(
  `\\[([^\\]]+)\\]\\((\\/(?!\\/)[^)\\s]*)\\)|(${CONTACT_EMAIL.replace(/\./g, '\\.')})`,
  'g',
);
const LINK = 'font-medium text-[#007a5a] underline underline-offset-2 hover:text-black';

// Shows an answer as text. Only links to pages of this site and the contact address become links.
export default function ChatText({ text, onLink }: { text: string; onLink: () => void }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [whole, label, href] = match;
    parts.push(text.slice(last, match.index));
    parts.push(
      href ? (
        <Link key={match.index} href={href} onClick={onLink} className={LINK}>
          {label}
        </Link>
      ) : (
        <a key={match.index} href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
          {whole}
        </a>
      ),
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
