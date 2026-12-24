import type { BlogPost } from './types';
import { aiAgentCost } from './ai-agent-development-cost';
import { aiAgentVsChatbot } from './ai-agent-vs-chatbot';
import { howToBuildAnAiAgent } from './how-to-build-an-ai-agent';

// Adding a post here publishes it at /blogs/<slug>, on the blog page and in the sitemap.
// Posts with the same date keep this order.
export const BLOG_POSTS: BlogPost[] = [aiAgentVsChatbot, aiAgentCost, howToBuildAnAiAgent];

export const codePost = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);
