import Link from 'next/link';
import SourceLink from '@/features/blog/SourceLink';
import type { BlogPost } from './types';

export const aiAgentVsChatbot: BlogPost = {
  slug: 'ai-agent-vs-chatbot',
  title: 'AI Agent vs Chatbot: Which Does Your Business Need?',
  description:
    'A chatbot answers questions. An AI agent takes actions in your systems. See how they differ in cost and risk, with examples and a quick way to choose.',
  category: 'AI agents',
  date: '2026-12-24',
  image: '/blog/ai-agent-vs-chatbot.jpg',
  imageAlt: 'A chatbot replying to a question, beside an AI agent completing a list of steps',
  readMinutes: 6,
  service: 'ai-chatbot-development',
  intro: (
    <>
      <p>
        A chatbot answers questions. An AI agent gets a task done. Ask a chatbot “Can I return these
        shoes?” and it explains your return policy. Ask an agent, and it finds the order, checks the
        date, creates the return label and emails it to the customer.
      </p>
      <p>
        That one difference decides what you will pay, what can go wrong and how long the project
        takes. Many products sold as agents are really chatbots, so it helps to know which one you
        are looking at before you sign anything.
      </p>
      <div className="takeaway">
        <p>
          <strong>The short answer</strong>
        </p>
        <ul>
          <li>
            Choose a <strong>chatbot</strong> when people need information that you have already
            written down.
          </li>
          <li>
            Choose an <strong>AI agent</strong> when finishing the job means looking things up,
            making a decision and changing something in another system.
          </li>
          <li>
            Choose <strong>ordinary automation</strong> when the steps are the same every time. It
            is cheaper and more predictable than either.
          </li>
        </ul>
      </div>
    </>
  ),
  sections: [
    {
      id: 'difference',
      heading: 'What is the difference between an AI agent and a chatbot?',
      body: (
        <>
          <p>
            Both can use the same language model. What changes is what the software is allowed to do
            with it.
          </p>
          <p>
            A <strong>chatbot</strong> takes a message and returns a message. Older ones follow a
            script of buttons and keywords. Newer ones use a language model and look up your help
            pages before they reply.
          </p>
          <p>
            An <strong>AI agent</strong> is given a goal and a set of tools, such as your order
            system, your calendar or your email. It chooses the next step, looks at the result and
            carries on until the job is done or it needs a person. Anthropic, which makes the Claude
            models, draws the line in the same place: in a workflow the steps are fixed in code,
            while in an agent the model{' '}
            <SourceLink href="https://www.anthropic.com/engineering/building-effective-agents">
              directs its own process and use of tools
            </SourceLink>
            .
          </p>
          <div className="table-scroll" role="group" aria-label="Comparison table" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Question</span>
                  </th>
                  <th scope="col">Chatbot</th>
                  <th scope="col">AI agent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Main job</th>
                  <td>Answer questions</td>
                  <td>Complete tasks</td>
                </tr>
                <tr>
                  <th scope="row">What it connects to</th>
                  <td>Your help pages and documents</td>
                  <td>Those, plus the systems where the work happens</td>
                </tr>
                <tr>
                  <th scope="row">Who decides the steps</th>
                  <td>You do, in advance</td>
                  <td>The model, within limits you set</td>
                </tr>
                <tr>
                  <th scope="row">Worst likely mistake</th>
                  <td>A wrong answer</td>
                  <td>A wrong action, such as a refund that should not have been paid</td>
                </tr>
                <tr>
                  <th scope="row">Cost to build and run</th>
                  <td>Lower</td>
                  <td>Higher, because of the connections, testing and extra model use</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: 'examples',
      heading: 'The same request, handled three ways',
      body: (
        <>
          <p>
            Say a customer writes: “My order arrived damaged, and I am travelling on Friday. What
            can you do?”
          </p>
          <ul>
            <li>
              <strong>A scripted chatbot</strong> spots the word “order” and offers a tracking link.
            </li>
            <li>
              <strong>An AI chatbot</strong> explains the policy on damaged goods and how to make a
              claim. The customer still has to make it.
            </li>
            <li>
              <strong>An AI agent</strong> finds the order, asks for a photo, checks stock and
              delivery dates, and offers a replacement by Thursday or a refund. Your team approves
              it with one click.
            </li>
          </ul>
          <p>
            The agent is clearly the best experience. It is also the only one of the three that
            needs access to your orders, stock and payments, and that is where most of the work
            goes.
          </p>
        </>
      ),
    },
    {
      id: 'choose-chatbot',
      heading: 'When a chatbot is enough',
      body: (
        <>
          <p>A chatbot is usually the better first step when:</p>
          <ul>
            <li>Your team answers the same questions every day.</li>
            <li>The answers are written down somewhere and kept up to date.</li>
            <li>The customer can finish the job alone once they know what to do.</li>
            <li>You want something useful live soon, at a low risk.</li>
          </ul>
          <p>
            It does not have to be basic. HeyDividend, an investment app we built, has an{' '}
            <Link href="/ai-chatbot-development">AI assistant</Link> that answers questions about
            the user’s own portfolio. It works because the answer is the thing people want.
          </p>
        </>
      ),
    },
    {
      id: 'choose-agent',
      heading: 'When an AI agent is worth it',
      body: (
        <>
          <p>
            OpenAI’s{' '}
            <SourceLink href="https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/">
              guide to building agents
            </SourceLink>{' '}
            suggests looking for work that ordinary automation has struggled with. It names three
            signs:
          </p>
          <ul>
            <li>
              <strong>Judgement.</strong> Decisions with exceptions, such as approving a refund.
            </li>
            <li>
              <strong>Rules that have grown out of control.</strong> Every change breaks something
              else.
            </li>
            <li>
              <strong>Messy information.</strong> The job starts with emails, PDFs or conversations
              rather than neat form fields.
            </li>
          </ul>
          <p>
            We would add a fourth: <strong>volume</strong>. If the task takes ten minutes and comes
            up twice a week, an agent will probably never pay for itself.
          </p>
          <p>Tasks that often fit include:</p>
          <ul>
            <li>Handling returns, bookings and changes from start to finish.</li>
            <li>Reading invoices or applications and entering them into another system.</li>
            <li>Researching new leads and preparing notes before a sales call.</li>
            <li>Sorting support tickets and drafting replies for a person to check.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'agent-washing',
      heading: 'How to tell if a product is really an agent',
      body: (
        <>
          <p>
            Gartner uses the term “agent washing” for vendors that rename existing chatbots and
            assistants without adding real agent abilities. In June 2025 it also{' '}
            <SourceLink href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027">
              predicted that more than 40% of agentic AI projects
            </SourceLink>{' '}
            would be cancelled by the end of 2027, because of rising costs, unclear value or weak
            risk controls.
          </p>
          <p>Four questions to ask any supplier, including us:</p>
          <ol>
            <li>Which of our systems will it read from, and which will it change?</li>
            <li>What can it do without a person approving it?</li>
            <li>What happens when it is unsure or a system is down?</li>
            <li>Can we see a record of every step it took?</li>
          </ol>
          <p>
            If the answer to the first question is “your website content”, you are being offered a
            chatbot. That may be exactly what you need, but it should be priced as one.
          </p>
        </>
      ),
    },
    {
      id: 'risks',
      heading: 'You are responsible for what either one says',
      body: (
        <>
          <p>
            In 2024 a Canadian tribunal ordered Air Canada to pay a customer after its website
            chatbot gave him the wrong rule about bereavement fares. The airline argued that the
            chatbot was responsible for its own actions. The tribunal disagreed and found the
            airline{' '}
            <SourceLink href="https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do">
              responsible for all the information on its website
            </SourceLink>
            .
          </p>
          <p>
            If you have users in the EU, there is a labelling rule too. Since 2 August 2026, people
            must be{' '}
            <SourceLink href="https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act">
              told that they are dealing with an AI system
            </SourceLink>
            , unless it is obvious. It is a sensible habit everywhere else. This is general
            information, so check your own case with a lawyer.
          </p>
        </>
      ),
    },
    {
      id: 'start',
      heading: 'You can start with one and grow into the other',
      body: (
        <>
          <p>You do not have to choose once and for all. A path that keeps the risk low:</p>
          <ol>
            <li>
              <strong>Answer.</strong> Launch a chatbot that uses your own documents and hands over
              to a person when it is unsure.
            </li>
            <li>
              <strong>Look up.</strong> Let it read live information, such as an order status. It
              still changes nothing.
            </li>
            <li>
              <strong>Suggest.</strong> Let it prepare actions that a person approves.
            </li>
            <li>
              <strong>Act.</strong> Let it complete the safe, low-value actions alone, once the
              record shows it gets them right.
            </li>
          </ol>
          <p>
            Each step is useful even if you stop there, and the conversations from one step show you
            what the next should be. If you are ready to plan it, read{' '}
            <Link href="/blogs/how-to-build-an-ai-agent">how to build an AI agent</Link> and{' '}
            <Link href="/blogs/ai-agent-development-cost">what an AI agent costs</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'questions',
      heading: 'Common questions',
      body: (
        <>
          <h3>Is ChatGPT a chatbot or an AI agent?</h3>
          <p>
            It can be either. When it answers from what it knows, it works as a chatbot. When it
            browses, uses connected apps and works through several steps on your behalf, it works as
            an agent.
          </p>
          <h3>Can an AI agent replace my support team?</h3>
          <p>
            Plan for it to take the repeated work, not the whole job. Someone still has to handle
            unusual cases, approve risky actions and keep the information it relies on correct.
          </p>
          <h3>Do I need my own AI model?</h3>
          <p>
            Usually not. Most projects use an existing model from a provider such as OpenAI,
            Anthropic or Google and connect it to your information and systems.
          </p>
        </>
      ),
    },
  ],
};
