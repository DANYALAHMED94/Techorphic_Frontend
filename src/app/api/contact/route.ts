import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { clientIp, createRateLimiter } from '@/lib/rateLimit';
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

const MAX = { short: 200, message: 5000, list: 20, transcript: 40000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Light per-instance rate limit: 5 submissions per IP per 10 minutes.
const rateLimited = createRateLimiter(5, 10 * 60 * 1000);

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

interface Lead {
  name: string;
  email: string;
  company: string;
  timeline: string;
  howHear: string;
  message: string;
  services: string[];
  budget: string[];
  // The conversation, when the enquiry comes from the website chat. It is emailed, not saved.
  transcript: string;
}

function buildEmail(lead: Lead) {
  const origin = lead.transcript ? 'website chat' : 'contact form';
  const rows: Array<[string, string]> = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Company', lead.company],
    ['Services', lead.services.join(', ')],
    ['Budget', lead.budget.join(', ')],
    ['Wants to start', lead.timeline],
    ['Heard about us', lead.howHear],
  ];
  const filled = rows.filter(([, value]) => value);

  const text = [
    `New enquiry from the techorphic.com ${origin}`,
    '',
    ...filled.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    lead.message || '(no message)',
    '',
    ...(lead.transcript ? ['Chat:', lead.transcript, ''] : []),
    'Reply to this email to answer the client directly.',
  ].join('\n');

  const html = `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;color:#111">
  <h2 style="margin:0 0 4px">New enquiry from ${escapeHtml(lead.name)}</h2>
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
  <h3 style="margin:24px 0 8px">Message</h3>
  <div style="white-space:pre-wrap;padding:12px;border:1px solid #eee;background:#fafafa">${escapeHtml(
    lead.message || '(no message)',
  )}</div>${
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
    throw new Error('Contact email is not configured (SMTP_* / CONTACT_TO missing)');
  }
  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const { text, html } = buildEmail(lead);
  await transporter.sendMail({
    from: { name: 'Techorphic Website', address: SMTP_USER },
    to: CONTACT_TO.split(',')
      .map((a) => a.trim())
      .filter(Boolean),
    replyTo: { name: lead.name, address: lead.email },
    subject: `New enquiry from ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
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
        // Strapi has no timeline field, so it is kept with the message.
        message: lead.timeline
          ? `${lead.message}\n\nWants to start: ${lead.timeline}`
          : lead.message,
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

  if (rateLimited(clientIp(request))) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429 },
    );
  }

  const lead: Lead = {
    name: str(body.name, MAX.short),
    email: str(body.email, MAX.short),
    company: str(body.company, MAX.short),
    timeline: str(body.timeline, MAX.short),
    howHear: str(body.howHear, MAX.short),
    message: str(body.message, MAX.message),
    services: list(body.selectedServices),
    budget: list(body.selectedBudget),
    transcript: str(body.transcript, MAX.transcript),
  };

  if (!lead.name) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  if (!EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  // The email is what the team acts on; the Strapi lead is a backup record.
  const [emailResult, saveResult] = await Promise.allSettled([sendEmail(lead), saveLead(lead)]);
  if (emailResult.status === 'rejected')
    console.error('[contact] email failed:', emailResult.reason);
  if (saveResult.status === 'rejected')
    console.error('[contact] Strapi save failed:', saveResult.reason);

  const saved = saveResult.status === 'fulfilled' && saveResult.value;
  if (emailResult.status === 'rejected' && !saved) {
    return NextResponse.json(
      { error: `We could not send your message. Please email us at ${CONTACT_EMAIL}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
