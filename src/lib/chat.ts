// Shared by the chat window and app/api/chat/route.ts.

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// Asked for before the first message.
export interface ChatContact {
  // Groups the emails about one chat in the team's inbox.
  id: string;
  name: string;
  email: string;
  phone: string;
}

export function transcript(messages: ChatMessage[]): string {
  return messages
    .map(({ role, content }) => `${role === 'user' ? 'Visitor' : 'Assistant'}: ${content}`)
    .join('\n\n');
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Accepts numbers from any country, with or without spaces, dots, dashes and brackets.
export function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '').length;
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15;
}

export const CHAT_LIMITS = {
  // Characters in one visitor message.
  message: 1000,
  // Visitor messages in one chat. After that the window offers to send the chat to the team.
  turns: 20,
  // Characters accepted back from the browser for one earlier answer.
  answer: 6000,
};

// The assistant ends an answer with this when the visitor should hear from the team.
// The window removes it from the text and offers to send the chat to them.
export const SHOW_FORM = '[[form]]';
