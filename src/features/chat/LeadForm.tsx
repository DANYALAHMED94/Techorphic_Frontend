'use client';

import { useState } from 'react';
import Link from 'next/link';
import { submitAuditRequest } from '@/lib/api';
import type { ChatMessage } from '@/lib/chat';

const FIELD =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-black placeholder:text-gray-500 focus:border-[#007a5a] focus:outline-none focus:ring-2 focus:ring-[#00E2A6]/50';

interface LeadFormProps {
  messages: ChatMessage[];
  onSent: () => void;
  onCancel: () => void;
}

// Goes to the same place as the contact form, with the chat attached.
export default function LeadForm({ messages, onSent, onCancel }: LeadFormProps) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    setSending(true);
    setError('');
    try {
      await submitAuditRequest({
        website: field('website'),
        name: field('name'),
        email: field('email'),
        message: field('message'),
        howHear: 'Website chat',
        transcript: messages
          .map(({ role, content }) => `${role === 'user' ? 'Visitor' : 'Assistant'}: ${content}`)
          .join('\n\n'),
      });
      onSent();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Your details were not sent. Please try again.',
      );
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Leave your details"
      className="space-y-3 rounded-2xl border border-[#00E2A6] bg-white p-4"
    >
      <p className="font-semibold text-black">Leave your details and our team will email you</p>
      {/* Spam trap: hidden from people, filled in by bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <input
        name="name"
        required
        maxLength={200}
        autoComplete="name"
        aria-label="Your name"
        placeholder="Your name"
        className={FIELD}
      />
      <input
        name="email"
        type="email"
        required
        maxLength={200}
        autoComplete="email"
        aria-label="Your email"
        placeholder="Your email"
        className={FIELD}
      />
      <textarea
        name="message"
        rows={2}
        maxLength={2000}
        aria-label="Your project in a line or two (optional)"
        placeholder="Your project in a line or two (optional)"
        className={`${FIELD} resize-none`}
      />
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <p className="text-xs text-[#404040]">
        We only use this to reply to you.{messages.length > 0 && ' This chat is sent with it.'} Read
        our{' '}
        <Link href="/privacy" target="_blank" className="underline">
          privacy policy
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={sending}
          className="flex-1 cursor-pointer rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-default disabled:opacity-60"
        >
          {sending ? 'Sending…' : 'Send details'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded-lg px-3 py-2.5 text-sm font-semibold text-[#404040] hover:text-black"
        >
          Not now
        </button>
      </div>
    </form>
  );
}
