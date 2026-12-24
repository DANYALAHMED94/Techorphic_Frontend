'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check, MessageCircle, X } from 'lucide-react';
import { CHAT_LIMITS, SHOW_FORM, transcript, type ChatContact, type ChatMessage } from '@/lib/chat';
import { CONTACT_EMAIL } from '@/lib/site';
import ChatText from './ChatText';
import SendChat from './SendChat';
import StartForm from './StartForm';

const STARTERS = [
  'What can you build for me?',
  'Have you built mobile apps?',
  'How do I get an estimate?',
];
const CONTACT_KEY = 'chat-contact';
const IDLE_MS = 3 * 60 * 1000;
const PHONE = '(max-width: 639px)';
const BUBBLE = 'max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5';

// The answer without the form marker, also while the marker is still arriving.
function visibleText(answer: string): string {
  const text = answer.split(SHOW_FORM).join('');
  for (let n = SHOW_FORM.length - 1; n > 0; n--) {
    if (text.endsWith(SHOW_FORM.slice(0, n))) return text.slice(0, -n).trimEnd();
  }
  return text.trimEnd();
}

// The chat button and window, on every page. It never opens by itself.
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  // Given before the first message. Kept for this browser tab, so a reload does not ask again.
  const [contact, setContact] = useState<ChatContact | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // The answer being written, or null when none is.
  const [answer, setAnswer] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState<'hidden' | 'open' | 'sent'>('hidden');

  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // How many messages the team has already been sent.
  const loggedRef = useRef(0);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const busy = answer !== null;
  const turns = messages.filter(({ role }) => role === 'user').length;
  const full = turns >= CHAT_LIMITS.turns;

  const openChat = () => {
    if (!contact) {
      try {
        setContact(JSON.parse(sessionStorage.getItem(CONTACT_KEY) ?? 'null'));
      } catch {
        // Storage is blocked, so the visitor is asked again.
      }
    }
    setOpen(true);
  };

  const start = (details: ChatContact) => {
    setContact(details);
    try {
      sessionStorage.setItem(CONTACT_KEY, JSON.stringify(details));
    } catch {
      // Storage is blocked. The chat still works.
    }
  };

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  // On a phone the window fills the screen: keep the page behind still, and keep the text box
  // above the keyboard, which covers the page without resizing it.
  useEffect(() => {
    if (!open) return;
    if (!window.matchMedia(PHONE).matches) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const view = window.visualViewport;
    const fit = () => {
      if (!view || !panelRef.current) return;
      panelRef.current.style.height = `${view.height}px`;
      panelRef.current.style.top = `${view.offsetTop}px`;
    };
    fit();
    view?.addEventListener('resize', fit);
    view?.addEventListener('scroll', fit);
    return () => {
      document.body.style.overflow = overflow;
      view?.removeEventListener('resize', fit);
      view?.removeEventListener('scroll', fit);
    };
  }, [open]);

  // The text box appears once the contact details are in.
  useEffect(() => {
    if (open && contact && !window.matchMedia(PHONE).matches) inputRef.current?.focus();
  }, [open, contact]);

  useEffect(() => {
    const log = logRef.current;
    if (open && log) log.scrollTop = log.scrollHeight;
  }, [open, messages, answer, form, error]);

  // Emails the conversation to the team when the visitor leaves the page or stops writing. It is
  // sent again only if something was added, and always in full.
  useEffect(() => {
    if (!contact || messages.length === 0) return;
    const log = () => {
      if (loggedRef.current >= messages.length) return;
      const before = loggedRef.current;
      loggedRef.current = messages.length;
      fetch('/api/contact', {
        method: 'POST',
        // Lets the request finish after the page is closed.
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, source: 'chat-log', transcript: transcript(messages) }),
      })
        .then((res) => {
          if (!res.ok) loggedRef.current = before;
        })
        .catch(() => {
          loggedRef.current = before;
        });
    };
    // Phones do not always report a closed page, but they do report a hidden one.
    const onHide = () => {
      if (document.visibilityState === 'hidden') log();
    };
    const idle = setTimeout(log, IDLE_MS);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', log);
    return () => {
      clearTimeout(idle);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', log);
    };
  }, [contact, messages]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy || full) return;
    const next: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setError('');
    setAnswer('');

    let reply = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok || !res.body) {
        const { error: message } = await res.json().catch(() => ({ error: '' }));
        throw new Error(message);
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        setAnswer(visibleText(reply));
      }
      const said = visibleText(reply).slice(0, CHAT_LIMITS.answer);
      setMessages([
        ...next,
        { role: 'assistant', content: said || 'You can ask our team to contact you below.' },
      ]);
      const last = next.filter(({ role }) => role === 'user').length >= CHAT_LIMITS.turns;
      if (reply.includes(SHOW_FORM) || last) {
        setForm((current) => (current === 'sent' ? current : 'open'));
      }
    } catch (err) {
      // Put the question back, so the visitor can send it again.
      setMessages(messages);
      setInput(content);
      // A dropped connection has a technical message, so only the server's own text is shown.
      const fromServer = err instanceof Error && !(err instanceof TypeError) && err.message;
      setError(
        fromServer || `The answer did not arrive. Please try again, or email ${CONTACT_EMAIL}.`,
      );
    } finally {
      setAnswer(null);
    }
  };

  const closeOnPhone = () => {
    if (window.matchMedia(PHONE).matches) setOpen(false);
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : openChat())}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Chat with our AI assistant'}
        className="fixed right-4 bottom-4 z-50 flex h-14 min-w-14 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/30 bg-black px-4 text-white shadow-lg transition-colors duration-200 hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A77B] sm:right-6 sm:bottom-6"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6 text-[#00FFBC]" />
            <span className="hidden pr-1 text-sm font-semibold sm:inline">Ask us</span>
          </>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-labelledby="chat-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') close();
            }}
            className="fixed inset-x-0 top-0 z-[900] flex h-dvh flex-col overflow-hidden bg-white text-black shadow-2xl sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-24 sm:h-[min(620px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-3xl sm:border sm:border-black/10"
          >
            <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
              <div>
                <h2 id="chat-title" className="font-display text-lg">
                  Techorphic
                </h2>
                <p className="text-sm text-[#00FFBC]">AI assistant</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close chat"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              ref={logRef}
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5 text-base leading-relaxed"
            >
              <div role="log" aria-busy={busy} className="space-y-3">
                <p className={`${BUBBLE} bg-[#effffa]`}>
                  Hi! Ask me about our services, the apps and websites we have built, or how to
                  start a project.
                </p>
                {messages.map(({ role, content }, i) =>
                  role === 'user' ? (
                    <p key={i} className={`${BUBBLE} ml-auto w-fit bg-black text-white`}>
                      {content}
                    </p>
                  ) : (
                    <p key={i} className={`${BUBBLE} w-fit bg-[#effffa]`}>
                      <ChatText text={content} onLink={closeOnPhone} />
                    </p>
                  ),
                )}
                {busy && (
                  <p className={`${BUBBLE} w-fit bg-[#effffa]`}>
                    {answer ? (
                      <ChatText text={answer} onLink={closeOnPhone} />
                    ) : (
                      <span className="motion-safe:animate-pulse">Writing an answer…</span>
                    )}
                  </p>
                )}
              </div>

              {!contact && <StartForm onStart={start} />}
              {contact && messages.length === 0 && !busy && (
                <div className="flex flex-col items-start gap-2 pt-1">
                  {STARTERS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => send(question)}
                      className="cursor-pointer rounded-full border border-black/20 px-4 py-2 text-left text-sm font-medium transition-colors hover:border-black hover:bg-black hover:text-white"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}
              {contact && form === 'open' && (
                <SendChat
                  contact={contact}
                  messages={messages}
                  onSent={() => {
                    loggedRef.current = messages.length;
                    setForm('sent');
                  }}
                  onCancel={() => setForm('hidden')}
                />
              )}
              {form === 'sent' && (
                <p
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#00E2A6] p-4"
                >
                  <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#00FFBC]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  Thank you. Our team will get back to you by email or phone.
                </p>
              )}
            </div>

            <div className="border-t border-black/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              {contact && messages.length > 0 && !busy && form === 'hidden' && (
                <button
                  type="button"
                  onClick={() => setForm('open')}
                  className="mb-2 cursor-pointer text-sm font-semibold text-[#007a5a] underline underline-offset-4 hover:text-black"
                >
                  Prefer a person? Ask our team to contact you
                </button>
              )}
              {!contact ? null : full ? (
                <p className="py-2 text-sm text-[#404040]">
                  This chat has reached its limit. Our team can take it from here.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="flex items-end gap-2"
                >
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        send(input);
                      }
                    }}
                    rows={1}
                    maxLength={CHAT_LIMITS.message}
                    enterKeyHint="send"
                    aria-label="Your question"
                    placeholder="Type your question"
                    className="field-sizing-content max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-gray-300 px-4 py-2.5 text-base focus:border-[#007a5a] focus:outline-none focus:ring-2 focus:ring-[#00E2A6]/50"
                  />
                  <button
                    type="submit"
                    disabled={busy || !input.trim()}
                    aria-label="Send"
                    className="flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#00FFBC] text-black transition-colors hover:bg-[#00E2A6] disabled:cursor-default disabled:bg-gray-200 disabled:text-gray-500"
                  >
                    <ArrowUp className="h-5 w-5" />
                  </button>
                </form>
              )}
              <p className="mt-2 text-xs text-[#404040]">
                AI answers can be wrong.{' '}
                <Link href="/privacy" onClick={closeOnPhone} className="underline">
                  How we use chat messages
                </Link>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
