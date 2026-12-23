import type { ServicePage } from './types';

export const securityTesting: ServicePage = {
  slug: 'security-testing',
  name: 'Security Testing',
  description:
    'Security checks for websites, apps and APIs, with findings ranked by risk and help to fix them. See what we check and what we do not.',
  intro:
    'We check your website, app or API for common weaknesses, explain what each one means for your business and help you fix them.',
  builds: {
    heading: 'What we can check',
    items: [
      {
        title: 'Websites and web apps',
        text: 'Login, forms, file uploads and what each type of user can reach.',
      },
      {
        title: 'APIs and mobile apps',
        text: 'What the app sends and stores, and whether one user can ask for another user’s data.',
      },
      {
        title: 'Cloud settings',
        text: 'Public files, open databases, old accounts and access that is wider than it needs to be.',
      },
      {
        title: 'Code and libraries',
        text: 'Known weaknesses in the components you use, and passwords left in the code.',
      },
    ],
  },
  fit: {
    heading: 'Is this the right kind of test?',
    goodHeading: 'Our checks suit you when',
    good: [
      'You are about to launch something that holds personal data or payments.',
      'You inherited software and do not know how safe it is.',
      'You want problems fixed, not only listed.',
    ],
    otherHeading: 'You need a specialist firm when',
    other: [
      'A customer, bank or regulator asks for a report from an accredited tester.',
      'You believe someone is inside your systems now. You need an incident response team today.',
      'You need a certificate such as ISO 27001. Only an accredited body can issue one.',
    ],
  },
  guide: {
    heading: 'What we look for first',
    intro:
      'Most break-ins use ordinary mistakes. We begin with the kinds of weakness listed in the OWASP Top 10, a public list used across the industry.',
    items: [
      {
        title: 'Seeing other people’s data',
        text: 'Changing a number in the address should not open someone else’s invoice. It is a common fault, and automatic scanners often miss it.',
      },
      {
        title: 'Weak login',
        text: 'No limit on password attempts, reset links that never expire, or no second step for administrators.',
      },
      {
        title: 'Input treated as commands',
        text: 'Text typed into a form should never be run by the database or by another visitor’s browser.',
      },
      {
        title: 'Settings left open',
        text: 'Test pages, default passwords and storage that anyone can read.',
      },
      {
        title: 'Out-of-date parts',
        text: 'Old plugins and libraries with weaknesses that are already public.',
      },
    ],
  },
  steps: [
    {
      title: 'Agree the limits',
      text: 'You confirm in writing what we may test, when and how far we may go. We never test without permission from the owner.',
    },
    {
      title: 'Test',
      text: 'We combine automatic scans with checks by hand, and call you at once if we find something serious.',
    },
    {
      title: 'Explain',
      text: 'You get a list ranked by risk, in plain language, with steps to repeat each problem.',
    },
    {
      title: 'Fix and check again',
      text: 'We help your developers or make the fixes ourselves, then test them again.',
    },
  ],
  questions: {
    heading: 'Questions about security testing',
    items: [
      {
        title: 'Is this a penetration test?',
        text: 'It uses many of the same methods, with the aim of finding and fixing common weaknesses. If you need a formal penetration test for a contract, use an accredited firm. We can help you prepare and fix what they find.',
      },
      {
        title: 'Will you be able to say we are secure?',
        text: 'No honest tester can. We can say what we checked, what we found and what was fixed on that date. New weaknesses appear, so repeat the check after large changes.',
      },
      {
        title: 'What happens to the data you see?',
        text: 'We use test accounts wherever possible and look at no more real data than we need. Findings are shared only with the people you name.',
      },
      {
        title: 'What does it cost?',
        text: 'The number of user types and features matters more than the number of pages. Tell us what the system does and whether you have a test copy, and we will send an estimate.',
      },
    ],
  },
  related: ['qa-testing', 'performance-testing', 'cloud-infrastructure-monitoring'],
  closing: {
    heading: 'Want a second pair of eyes?',
    text: 'Tell us what the system does and what data it holds. Please do not send passwords. We will reply with questions and an estimate.',
  },
};
