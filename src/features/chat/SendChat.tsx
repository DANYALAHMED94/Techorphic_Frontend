'use client';

import { useState } from 'react';
import { submitAuditRequest } from '@/lib/api';
import { transcript, type ChatContact, type ChatMessage } from '@/lib/chat';

const FIELD =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-black placeholder:text-gray-500 focus:border-[#007a5a] focus:outline-none focus:ring-2 focus:ring-[#00E2A6]/50';

interface SendChatProps {
  contact: ChatContact;
  messages: ChatMessage[];
  onSent: () => void;
  onCancel: () => void;
}

// Tells the team that the visitor wants a reply. Goes to the same inbox as the contact form.
export default function SendChat({ contact, messages, onSent, onCancel }: SendChatProps) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    setSending(true);
    setError('');
    try {
      await submitAuditRequest({
        ...contact,
        source: 'chat',
        message: String(data.get('message') ?? '').trim(),
        howHear: 'Website chat',
        transcript: transcript(messages),
      });
      onSent();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your request was not sent. Please try again.');
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Ask our team to contact you"
      className="space-y-3 rounded-2xl border border-[#00E2A6] bg-white p-4"
    >
      <p className="font-semibold text-black">Ask our team to contact you</p>
      <textarea
        name="message"
        rows={2}
        maxLength={2000}
        aria-label="Anything to add? (optional)"
        placeholder="Anything to add? (optional)"
        className={`${FIELD} resize-none`}
      />
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <p className="text-xs text-[#404040]">
        They will reply to {contact.email} or {contact.phone}.
      </p>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={sending}
          className="flex-1 cursor-pointer rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-default disabled:opacity-60"
        >
          {sending ? 'Sending…' : 'Contact me'}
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
