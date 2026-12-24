'use client';

import { useState } from 'react';
import Link from 'next/link';
import { submitAuditRequest } from '@/lib/api';
import { EMAIL_RE, isPhone, type ChatContact } from '@/lib/chat';

const FIELD =
  'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-black placeholder:text-gray-500 focus:border-[#007a5a] focus:outline-none focus:ring-2 focus:ring-[#00E2A6]/50 aria-invalid:border-red-700';

// Shown before the first message. The team is emailed as soon as it is sent, so they can follow
// up even when the visitor leaves without writing.
export default function StartForm({ onStart }: { onStart: (contact: ChatContact) => void }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<{ field?: 'name' | 'email' | 'phone'; text: string } | null>(
    null,
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const contact = {
      id: crypto.randomUUID(),
      name: value('name'),
      email: value('email'),
      phone: value('phone'),
    };

    const problem = !contact.name
      ? { field: 'name' as const, text: 'Please enter your name.' }
      : !EMAIL_RE.test(contact.email)
        ? { field: 'email' as const, text: 'Please enter an email address, like name@company.com.' }
        : !isPhone(contact.phone)
          ? {
              field: 'phone' as const,
              text: 'Please enter a phone number with its country code, like +44 20 7946 0958.',
            }
          : null;
    setError(problem);
    if (problem) {
      form.querySelector<HTMLElement>(`[name="${problem.field}"]`)?.focus();
      return;
    }

    setSending(true);
    try {
      await submitAuditRequest({
        ...contact,
        website: value('website'),
        source: 'chat-start',
        howHear: 'Website chat',
        message: `Started a chat on ${window.location.pathname}`,
      });
      onStart(contact);
    } catch (err) {
      // A dropped connection has a technical message, so only the server's own text is shown.
      const fromServer = err instanceof Error && !(err instanceof TypeError) && err.message;
      setError({ text: fromServer || 'Your details were not sent. Please try again.' });
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Start a chat"
      className="space-y-3 rounded-2xl border border-[#00E2A6] bg-white p-4"
    >
      <p className="font-semibold text-black">Where can our team reach you?</p>
      {/* Spam trap: hidden from people, filled in by bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <label className="block text-sm font-medium">
        Name
        <input
          name="name"
          required
          maxLength={200}
          autoComplete="name"
          aria-invalid={error?.field === 'name'}
          placeholder="Your name"
          className={FIELD}
        />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          aria-invalid={error?.field === 'email'}
          placeholder="name@company.com"
          className={FIELD}
        />
      </label>
      <label className="block text-sm font-medium">
        Phone, with country code
        <input
          name="phone"
          type="tel"
          required
          maxLength={30}
          autoComplete="tel"
          aria-invalid={error?.field === 'phone'}
          placeholder="+44 20 7946 0958"
          className={FIELD}
        />
      </label>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error.text}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="w-full cursor-pointer rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-default disabled:opacity-60"
      >
        {sending ? 'Starting…' : 'Start chat'}
      </button>
      <p className="text-xs text-[#404040]">
        Our team receives these details now and may contact you about your project. Read our{' '}
        <Link href="/privacy" target="_blank" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
