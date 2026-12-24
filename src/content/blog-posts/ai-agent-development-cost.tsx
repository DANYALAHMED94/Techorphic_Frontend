import Link from 'next/link';
import SourceLink from '@/features/blog/SourceLink';
import type { BlogPost } from './types';

export const aiAgentCost: BlogPost = {
  slug: 'ai-agent-development-cost',
  title: 'AI Agent Development Cost: What You Really Pay For',
  description:
    'What drives the cost of building an AI agent, a worked example of monthly model fees at current prices, and seven ways to keep the budget under control.',
  category: 'AI agents',
  date: '2026-12-24',
  image: '/blog/ai-agent-development-cost.jpg',
  imageAlt: 'The parts of an AI agent budget: build, model use, hosting and upkeep',
  readMinutes: 7,
  service: 'ai-chatbot-development',
  intro: (
    <>
      <p>
        Search for the cost of an AI agent and you will find almost any number. In late 2026, one
        published guide lists{' '}
        <SourceLink href="https://www.goodfirms.co/blog/ai-agent-development-cost">
          $7,000 to $14,000
        </SourceLink>{' '}
        for an agent that connects to one or two systems. Another puts an agent that plans its own
        work at{' '}
        <SourceLink href="https://www.cleveroad.com/blog/ai-agent-development-cost/">
          $80,000 to $120,000
        </SourceLink>{' '}
        or more.
      </p>
      <p>
        Both can be right, because “AI agent” covers very different projects. This guide explains
        what moves the price, so you can judge a quote and decide what to leave out of your first
        version.
      </p>
      <div className="takeaway">
        <p>
          <strong>The short answer</strong>
        </p>
        <ul>
          <li>
            You pay three times: once to <strong>build</strong> it, every month to{' '}
            <strong>run</strong> it, and regularly to <strong>look after</strong> it.
          </li>
          <li>
            The build price depends mostly on how many systems the agent connects to and how much it
            may do without approval.
          </li>
          <li>
            Model fees can be smaller than people expect. In our example below, 3,000 conversations
            a month cost between about $12 and $468, depending on the model.
          </li>
        </ul>
      </div>
    </>
  ),
  sections: [
    {
      id: 'build',
      heading: 'What drives the cost of building an AI agent?',
      body: (
        <>
          <p>
            Getting a language model to reply takes a day. Most of the budget goes on everything
            around it.
          </p>
          <h3>1. The number of systems it connects to</h3>
          <p>
            Each connection needs sign-in, permissions, error handling and testing. A modern system
            with a well-documented API is quick to connect. A ten-year-old internal system with no
            API can cost more than the rest of the project.
          </p>
          <h3>2. What it is allowed to do</h3>
          <p>
            Reading is cheap to make safe. Changing things is not. An agent that issues refunds
            needs limits, approval screens, a record of every action and a way to undo mistakes.
          </p>
          <h3>3. The state of your information</h3>
          <p>
            If your policies live in three documents that disagree, someone has to sort that out
            first. It is often the least expected cost, and it is work your own team has to join.
          </p>
          <h3>4. How right it has to be</h3>
          <p>
            Drafting replies for a person to check needs far less testing than acting alone. Going
            from “usually right” to “right enough to trust” takes a set of real test cases and
            several rounds of improvement.
          </p>
          <h3>5. Where people use it</h3>
          <p>
            Adding an agent to a tool your team already uses is cheaper than building a new web or
            mobile app around it. Voice, several languages and WhatsApp all add work.
          </p>
          <h3>6. Rules for your industry</h3>
          <p>
            Health, finance and children’s data bring extra requirements for storage, access and
            review. Raise them on day one, because they are expensive to add later.
          </p>
        </>
      ),
    },
    {
      id: 'sizes',
      heading: 'Three sizes of project',
      body: (
        <>
          <p>
            It helps to work out which of these you are asking for before you compare quotes. Two
            suppliers can both say “agent” and mean different rows.
          </p>
          <div className="table-scroll" role="group" aria-label="Project sizes" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Size</th>
                  <th scope="col">What it does</th>
                  <th scope="col">Where the money goes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Assistant</th>
                  <td>Answers from your documents and hands over to a person</td>
                  <td>Preparing the documents, testing the answers, the chat screen</td>
                </tr>
                <tr>
                  <th scope="row">Agent with approval</th>
                  <td>Looks things up in one to three systems and prepares actions for a person</td>
                  <td>Connections, the approval screen, test cases</td>
                </tr>
                <tr>
                  <th scope="row">Agent that acts alone</th>
                  <td>Completes the whole task across several systems, within limits</td>
                  <td>Safety checks, monitoring, security review, recovery from errors</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            If you are not sure an agent is what you need, start with{' '}
            <Link href="/blogs/ai-agent-vs-chatbot">AI agent vs chatbot</Link>. The first row is a
            chatbot, and for many businesses it is enough.
          </p>
        </>
      ),
    },
    {
      id: 'running-cost',
      heading: 'What does an AI agent cost to run each month?',
      body: (
        <>
          <p>
            Model providers charge by the token, which is a piece of text a little shorter than a
            word. You pay one price for what the model reads and a higher one for what it writes.
          </p>
          <p>
            An agent reads far more than a chatbot. It calls the model several times for one task,
            and each time it reads the instructions and the conversation so far again.
          </p>
          <h3>A worked example</h3>
          <p>
            Take a support agent that handles 3,000 conversations a month. We assume that each one
            needs six calls to the model, and that each call reads 5,000 tokens and writes 300. That
            makes 90 million tokens read and 5.4 million written.
          </p>
          <div className="table-scroll" role="group" aria-label="Monthly model fees" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">Price per million tokens (read / written)</th>
                  <th scope="col">Per month</th>
                  <th scope="col">Per conversation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Claude Haiku 5.5 (small)</th>
                  <td>$0.10 / $0.50</td>
                  <td>$11.70</td>
                  <td>$0.004</td>
                </tr>
                <tr>
                  <th scope="row">Claude Sonnet 5.6 (medium)</th>
                  <td>$2 / $10</td>
                  <td>$234</td>
                  <td>$0.08</td>
                </tr>
                <tr>
                  <th scope="row">Claude Opus 5.6 (large)</th>
                  <td>$4 / $20</td>
                  <td>$468</td>
                  <td>$0.16</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            These use{' '}
            <SourceLink href="https://platform.claude.com/docs/en/about-claude/pricing">
              Anthropic’s published prices
            </SourceLink>{' '}
            in December 2026, before any discount.{' '}
            <SourceLink href="https://developers.openai.com/api/docs/pricing">OpenAI</SourceLink>{' '}
            and <SourceLink href="https://ai.google.dev/gemini-api/docs/pricing">Google</SourceLink>{' '}
            publish their own lists, and all of them change often. Put your own numbers in before
            you budget.
          </p>
          <p>
            The largest model costs 40 times as much as the smallest here. That is why good agents
            use a small model for simple steps and save the large one for hard decisions.
          </p>
          <h3>The other monthly costs</h3>
          <ul>
            <li>
              <strong>Hosting and storage</strong> for the agent, its records and your documents.
            </li>
            <li>
              <strong>Paid tools</strong>, such as web search. Anthropic charges $10 per 1,000
              searches, on top of the tokens.
            </li>
            <li>
              <strong>Messaging fees.</strong> WhatsApp{' '}
              <SourceLink href="https://developers.facebook.com/docs/whatsapp/pricing">
                charges per message
              </SourceLink>{' '}
              for many message types, although ordinary replies within its customer service window
              are free.
            </li>
            <li>
              <strong>People’s time</strong> to handle handovers and approvals.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'upkeep',
      heading: 'The cost most quotes leave out: upkeep',
      body: (
        <>
          <p>
            An agent is not finished on launch day. Your policies change, the systems it connects to
            are updated, and model providers retire old versions. Any of these can make a working
            agent start giving wrong answers.
          </p>
          <p>Ask every supplier who does the following, and what it costs:</p>
          <ul>
            <li>Reading a sample of conversations and fixing what went wrong.</li>
            <li>Running the test cases again after each change.</li>
            <li>Moving to a new model when the old one is retired.</li>
            <li>Watching the monthly bill and getting an alert when it jumps.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'save',
      heading: 'Seven ways to spend less',
      body: (
        <>
          <ol>
            <li>
              <strong>Start with one task.</strong> Choose one that happens often and is easy to
              check.
            </li>
            <li>
              <strong>Keep a person in the loop at first.</strong> Approval is cheaper to build than
              full independence, and it teaches you what the agent gets wrong.
            </li>
            <li>
              <strong>Use fixed steps where you can.</strong> If the order never changes, write it
              as normal code. Anthropic’s own advice is to{' '}
              <SourceLink href="https://www.anthropic.com/engineering/building-effective-agents">
                find the simplest solution
              </SourceLink>{' '}
              and add complexity only when it is needed.
            </li>
            <li>
              <strong>Match the model to the step.</strong> Sorting a message does not need the most
              expensive model.
            </li>
            <li>
              <strong>Reuse what the model has already read.</strong> This is called prompt caching.
              On Claude Sonnet 5.6, text read from the cache costs $0.10 per million tokens instead
              of $2.
            </li>
            <li>
              <strong>Run work that can wait in batches.</strong> Anthropic takes 50% off for this.
              It suits overnight reports, not live chat.
            </li>
            <li>
              <strong>Set limits.</strong> Cap the number of steps per task and the spending per
              day, so a mistake cannot run all weekend.
            </li>
          </ol>
        </>
      ),
    },
    {
      id: 'worth-it',
      heading: 'How to work out if it will pay for itself',
      body: (
        <>
          <p>You need four numbers, and you probably have three of them already:</p>
          <ol>
            <li>How many times a month the task is done.</li>
            <li>How many minutes it takes a person.</li>
            <li>What an hour of that person’s time costs you.</li>
            <li>The share the agent could finish without help.</li>
          </ol>
          <p>
            Multiply them, and take away the monthly running and upkeep cost. For example, 1,000
            requests a month at 6 minutes each is 100 hours. If an agent could finish half of them,
            that is 50 hours a month.
          </p>
          <p>
            The fourth number is a guess until you test it. A small trial on your own past cases is
            the cheapest way to find out, and it is worth doing before you pay for a full build.
          </p>
        </>
      ),
    },
    {
      id: 'questions',
      heading: 'Common questions',
      body: (
        <>
          <h3>Is it cheaper to use a ready-made AI agent?</h3>
          <p>
            Often, yes, if your task is a common one and the product already connects to your
            systems. Check how it charges: a fee for each conversation or each solved case can
            overtake the cost of your own agent as you grow.
          </p>
          <h3>How long does it take to build an AI agent?</h3>
          <p>
            It depends on the same things as the price: connections, permissions and testing. Ask
            for a small working trial first. It gives you a real basis for the rest of the timeline.
          </p>
          <h3>What should I prepare before asking for a quote?</h3>
          <p>
            One task described from start to finish, a list of the systems involved, roughly how
            often it happens, and ten to twenty real examples, including awkward ones. Our guide on{' '}
            <Link href="/blogs/how-to-build-an-ai-agent">how to build an AI agent</Link> shows how
            they are used.
          </p>
        </>
      ),
    },
  ],
};
