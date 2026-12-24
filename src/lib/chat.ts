// Shared by the chat window and app/api/chat/route.ts.

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const CHAT_LIMITS = {
  // Characters in one visitor message.
  message: 1000,
  // Visitor messages in one chat. After that the window asks for contact details.
  turns: 20,
  // Characters accepted back from the browser for one earlier answer.
  answer: 6000,
};

// The assistant ends an answer with this when the visitor should get the contact form.
// The window removes it from the text and opens the form.
export const SHOW_FORM = '[[form]]';
