import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { systemPrompt, type Faq } from '@/content/chat/knowledge';
import { CHAT_LIMITS, type ChatMessage } from '@/lib/chat';
import { clientIp, createRateLimiter } from '@/lib/rateLimit';
import { CONTACT_EMAIL } from '@/lib/site';

// Answers the website chat with Claude and streams the reply as plain text.
//
// Env (server-only, set in Vercel → Settings → Environment Variables):
//   ANTHROPIC_API_KEY   key from the Claude Console. Without it the chat button is not shown
//                       (see app/layout.tsx), so redeploy after adding or removing it.
//   STRAPI_URL          Strapi base URL for the FAQs (falls back to NEXT_PUBLIC_STRAPI_URL)
//
// The endpoint is public and every answer costs money. The limits below slow abuse down, but
// they are counted per server instance. The hard cap is the spend limit in the Claude Console.

export const runtime = 'nodejs';
export const maxDuration = 60;

const MODEL = 'claude-opus-5-6';

const MINUTE = 60 * 1000;
const tooFast = createRateLimiter(15, 10 * MINUTE);
const tooManyToday = createRateLimiter(60, 24 * 60 * MINUTE);
const siteLimit = createRateLimiter(500, 24 * 60 * MINUTE);

const UNAVAILABLE = `The chat is not available right now. Please leave your details below or email ${CONTACT_EMAIL}.`;
const NO_ANSWER = `Sorry, I can't answer that here. You can email the team at ${CONTACT_EMAIL}.`;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

// Browsers send Origin with every POST, so this turns away other websites that call the endpoint.
function sameOrigin(request: Request): boolean {
  try {
    return new URL(request.headers.get('origin') ?? '').host === request.headers.get('host');
  } catch {
    return false;
  }
}

// Visitor and assistant messages take turns, starting and ending with the visitor.
function parseMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length % 2 === 0) return null;
  if (value.length > CHAT_LIMITS.turns * 2 - 1) return null;

  const messages: ChatMessage[] = [];
  for (const [i, item] of value.entries()) {
    const role = i % 2 === 0 ? 'user' : 'assistant';
    const max = role === 'user' ? CHAT_LIMITS.message : CHAT_LIMITS.answer;
    const content = typeof item?.content === 'string' ? item.content.trim() : '';
    if (item?.role !== role || !content || content.length > max) return null;
    messages.push({ role, content });
  }
  return messages;
}

// Kept for an hour. The chat still works without the FAQs.
async function fetchFaqs(): Promise<Faq[]> {
  const base = process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL;
  if (!base) return [];
  try {
    const res = await fetch(
      `${base.replace(/\/$/, '')}/api/homepage?populate[FAQSection][populate][0]=faqitem`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(3000) },
    );
    if (!res.ok) throw new Error(`Strapi responded ${res.status}`);
    const items = (await res.json())?.data?.FAQSection?.[0]?.faqitem;
    if (!Array.isArray(items)) return [];
    return items
      .map((item) => ({
        question: String(item?.question ?? '').trim(),
        answer: String(item?.answer ?? item?.Answer ?? '').trim(),
      }))
      .filter(({ question, answer }) => question && answer);
  } catch (error) {
    console.error('[chat] FAQs not loaded:', error);
    return [];
  }
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return fail(UNAVAILABLE, 503);
  if (!sameOrigin(request)) return fail('Invalid request', 403);

  let messages: ChatMessage[] | null;
  try {
    messages = parseMessages((await request.json())?.messages);
  } catch {
    messages = null;
  }
  if (!messages) return fail('Invalid request', 400);

  const ip = clientIp(request);
  if (tooFast(ip) || tooManyToday(ip)) {
    return fail(
      `You have sent a lot of messages. Please try again later, or email ${CONTACT_EMAIL}.`,
      429,
    );
  }
  if (siteLimit('all')) {
    console.error('[chat] daily message limit reached on this instance');
    return fail(UNAVAILABLE, 503);
  }

  const client = new Anthropic({ timeout: 30_000, maxRetries: 1 });

  let events;
  try {
    events = await client.beta.messages.create(
      {
        model: MODEL,
        // Includes the model's thinking, so it is well above the length of an answer.
        max_tokens: 4000,
        output_config: { effort: 'low' },
        system: [
          {
            type: 'text',
            text: systemPrompt(await fetchFaqs()),
            cache_control: { type: 'ephemeral' },
          },
        ],
        messages,
        // If a safety check wrongly declines a question, another Claude model answers it.
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        stream: true,
      },
      { signal: request.signal },
    );
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      console.error(`[chat] Claude API error ${error.status ?? ''}:`, error.message);
    } else {
      console.error('[chat] request failed:', error);
    }
    return fail(UNAVAILABLE, 502);
  }

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let answered = false;
      try {
        for await (const event of events) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            answered = true;
            controller.enqueue(encoder.encode(event.delta.text));
          } else if (event.type === 'message_delta' && event.delta.stop_reason === 'refusal') {
            controller.enqueue(encoder.encode(answered ? `\n\n${NO_ANSWER}` : NO_ANSWER));
            answered = true;
          }
        }
        if (!answered) controller.enqueue(encoder.encode(NO_ANSWER));
        controller.close();
      } catch (error) {
        if (!request.signal.aborted) console.error('[chat] stream failed:', error);
        controller.error(error);
      }
    },
    cancel() {
      events.controller.abort();
    },
  });

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
