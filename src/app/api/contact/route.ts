import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { clientIp, createRateLimiter } from '@/lib/rateLimit';
import { EMAIL_RE, isPhone } from '@/lib/chat';
import { CONTACT_EMAIL } from '@/lib/site';

// Contact form and website chat handler: emails the enquiry to the team and saves it as a lead in
// Strapi.
//
// Runs on the server, so the browser only ever talks to this site over HTTPS
// (the Strapi droplet is plain HTTP, which browsers block from an HTTPS page).
//
// Env (server-only, set in Vercel → Settings → Environment Variables):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  sending mailbox (Hostinger)
//   CONTACT_TO                                  comma-separated recipients
//   STRAPI_URL                                  Strapi base URL (falls back to NEXT_PUBLIC_STRAPI_URL)
//   CONTACT_SAVE_LEADS=false                    skip the Strapi save (used for local testing)

export const runtime = 'nodejs';

const UUID_RE = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const MAX = { short: 200, message: 5000, list: 20, transcript: 40000 };

// Light per-instance rate limit: 5 submissions per IP per 10 minutes.
const rateLimited = createRateLimiter(5, 10 * 60 * 1000);
// One chat can send its conversation several times.
const logRateLimited = createRateLimiter(30, 10 * 60 * 1000);

function str(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function list(value: unknown): string[] {
  return Array.isArray(value)
    ? value
        .filter((v): v is string => typeof v === 'string')
        .map((v) => v.trim().slice(0, MAX.short))
        .slice(0, MAX.list)
    : [];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Where the enquiry comes from. The chat sends:
//   'chat-start'  when a visitor gives their contact details, before the first message
//   'chat-log'    the conversation so far, when the visitor leaves or stops writing
//   'chat'        the conversation, when the visitor asks the team to contact them
const SOURCES = ['form', 'chat-start', 'chat-log', 'chat'] as const;
type Source = (typeof SOURCES)[number];

interface Lead {
  source: Source;
  name: string;
  email: string;
  // Only asked for in the chat.
  phone: string;
  company: string;
  timeline: string;
  howHear: string;
  message: string;
  services: string[];
  budget: string[];
  // The conversation. It is emailed, and saved only if the email fails.
  transcript: string;
  chatId: string;
}

function subjectFor(lead: Lead): string {
  if (lead.source === 'chat') return `${lead.name} asked for a reply in the website chat`;
  // The same subject for both, so mail apps show them as one conversation.
  if (lead.source !== 'form') return `Website chat with ${lead.name}`;
  return `New enquiry from ${lead.name}${lead.company ? ` (${lead.company})` : ''}`;
}

function buildEmail(lead: Lead) {
  const origin = lead.source === 'form' ? 'contact form' : 'website chat';
  const title = subjectFor(lead);
  const rows: Array<[string, string]> = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ['Company', lead.company],
    ['Services', lead.services.join(', ')],
    ['Budget', lead.budget.join(', ')],
    ['Wants to start', lead.timeline],
    ['Heard about us', lead.howHear],
  ];
  const filled = rows.filter(([, value]) => value);

  const text = [
    title,
    `Sent from the techorphic.com ${origin}`,
    '',
    ...filled.map(([label, value]) => `${label}: ${value}`),
    '',
    ...(lead.source === 'chat-log' ? [] : ['Message:', lead.message || '(no message)', '']),
    ...(lead.transcript ? ['Chat:', lead.transcript, ''] : []),
    'Reply to this email to answer the client directly.',
  ].join('\n');

  const html = `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;color:#111">
  <h2 style="margin:0 0 4px">${escapeHtml(title)}</h2>
  <p style="margin:0 0 20px;color:#666">Sent from the techorphic.com ${origin}</p>
  <table style="border-collapse:collapse;width:100%">
    ${filled
      .map(
        ([label, value]) => `<tr>
      <td style="padding:8px 12px;border:1px solid #eee;background:#fafafa;font-weight:bold;width:150px;vertical-align:top">${label}</td>
      <td style="padding:8px 12px;border:1px solid #eee">${escapeHtml(value)}</td>
    </tr>`,
      )
      .join('')}
  </table>
  ${
    lead.source === 'chat-log'
      ? ''
      : `<h3 style="margin:24px 0 8px">Message</h3>
  <div style="white-space:pre-wrap;padding:12px;border:1px solid #eee;background:#fafafa">${escapeHtml(
    lead.message || '(no message)',
  )}</div>`
  }${
    lead.transcript
      ? `
  <h3 style="margin:24px 0 8px">Chat</h3>
  <div style="white-space:pre-wrap;padding:12px;border:1px solid #eee">${escapeHtml(lead.transcript)}</div>`
      : ''
  }
  <p style="margin-top:24px;color:#666;font-size:13px">Reply to this email to answer ${escapeHtml(lead.name)} directly.</p>
</div>`;

  return { text, html };
}

async function sendEmail(lead: Lead): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    const missing = Object.entries({ SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO })
      .filter(([, value]) => !value)
      .map(([name]) => name);
    throw new Error(`Contact email is not configured. Missing: ${missing.join(', ')}`);
  }
  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // Fail soon enough to still save the enquiry while the visitor waits.
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  const { text, html } = buildEmail(lead);
  const thread = lead.chatId && `<chat-${lead.chatId}@techorphic.com>`;
  await transporter.sendMail({
    ...(thread &&
      (lead.source === 'chat-start'
        ? { messageId: thread }
        : { inReplyTo: thread, references: thread })),
    from: { name: 'Techorphic Website', address: SMTP_USER },
    to: CONTACT_TO.split(',')
      .map((a) => a.trim())
      .filter(Boolean),
    replyTo: { name: lead.name, address: lead.email },
    subject: subjectFor(lead),
    text,
    html,
  });
}

// Resolves true when saved, false when saving is switched off.
async function saveLead(lead: Lead): Promise<boolean> {
  if (process.env.CONTACT_SAVE_LEADS === 'false') return false;
  const base = process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL;
  if (!base) throw new Error('STRAPI_URL is not configured');
  const res = await fetch(`${base.replace(/\/$/, '')}/api/free-audit-request-submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: {
        name: lead.name,
        email: lead.email,
        companyName: lead.company,
        referralSource: lead.howHear,
        services: lead.services,
        budget: lead.budget,
        // Strapi has no timeline or phone field, so they are kept with the message.
        message: [
          lead.message,
          lead.timeline && `Wants to start: ${lead.timeline}`,
          lead.phone && `Phone: ${lead.phone}`,
          lead.transcript && `Chat:\n${lead.transcript}`,
        ]
          .filter(Boolean)
          .join('\n\n'),
      },
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Strapi responded ${res.status}`);
  return true;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: a hidden field real visitors never fill. Pretend success to bots.
  if (str(body.website, MAX.short)) return NextResponse.json({ ok: true });

  const source = SOURCES.find((s) => s === body.source) ?? 'form';
  const limited = source === 'chat-log' ? logRateLimited : rateLimited;
  if (limited(clientIp(request))) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429 },
    );
  }

  const lead: Lead = {
    source,
    name: str(body.name, MAX.short),
    email: str(body.email, MAX.short),
    phone: str(body.phone, MAX.short),
    company: str(body.company, MAX.short),
    timeline: str(body.timeline, MAX.short),
    howHear: str(body.howHear, MAX.short),
    message: str(body.message, MAX.message),
    services: list(body.selectedServices),
    budget: list(body.selectedBudget),
    transcript: str(body.transcript, MAX.transcript),
    chatId: UUID_RE.test(str(body.id, 36)) ? str(body.id, 36) : '',
  };

  if (!lead.name) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  if (source !== 'form' && !isPhone(lead.phone)) {
    return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  // The email is what the team acts on; the Strapi lead is a backup record. A visitor is already
  // saved when the chat starts, so a conversation is saved only if its email fails.
  const conversation = source === 'chat' || source === 'chat-log';
  const email = sendEmail(lead).then(
    () => true,
    (err) => {
      console.error('[contact] email failed:', err);
      return false;
    },
  );
  const save = () =>
    saveLead(lead).catch((err) => {
      console.error('[contact] Strapi save failed:', err);
      return false;
    });
  const [emailed, saved] = conversation
    ? [await email, !(await email) && (await save())]
    : await Promise.all([email, save()]);

  if (!emailed && !saved) {
    return NextResponse.json(
      { error: `We could not send your message. Please email us at ${CONTACT_EMAIL}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
