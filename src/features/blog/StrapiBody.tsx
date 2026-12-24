'use client';

import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';

// Some paragraphs were saved in Strapi with the characters "\n" where a line break was meant.
// Each one is split there into separate paragraphs, and empty paragraphs are left out.
const cleaned = (content: BlocksContent): BlocksContent =>
  content.flatMap((block): BlocksContent => {
    if (block.type !== 'paragraph') return [block];
    const [only] = block.children;
    if (block.children.length > 1 || only?.type !== 'text') return [block];
    return only.text
      .split(/(?:\\n)+/)
      .filter((text) => text.trim())
      .map((text) => ({ ...block, children: [{ ...only, text }] }));
  });

export default function StrapiBody({ content }: { content: BlocksContent }) {
  return <BlocksRenderer content={cleaned(content)} />;
}
