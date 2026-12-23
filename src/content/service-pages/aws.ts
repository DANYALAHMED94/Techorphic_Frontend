import type { ServicePage } from './types';

export const aws: ServicePage = {
  slug: 'aws-integration',
  name: 'AWS Integration',
  description:
    'Connect your website or app to AWS for hosting, storage, video and monitoring. See how Techorphic uses AWS on a streaming platform and get an estimate.',
  intro:
    'We connect websites and apps to Amazon Web Services for hosting, storage, video and monitoring, sized to your traffic and your budget.',
  work: {
    heading: 'AWS in a product we built',
    linkLabel: 'See how we use it',
    projects: [
      {
        key: 'indie',
        summary:
          'Filmmakers upload anything from a micro short to a full-length feature. AWS converts each film into versions that suit different screens and connections, then delivers it to viewers from a location near them.',
        highlights: [
          'AWS MediaConvert converts films automatically after upload',
          'Amazon CloudFront delivers the video for smooth playback',
          'Producers submit films through a portal, and an admin approves them',
        ],
      },
    ],
  },
  builds: {
    heading: 'What we can set up on AWS',
    items: [
      {
        title: 'Hosting for your app',
        text: 'A home for your website, API and database, with your domain and security certificate in place.',
      },
      {
        title: 'File and video handling',
        text: 'Uploads, conversion, storage and delivery for images, documents and video.',
      },
      {
        title: 'Automatic deployments',
        text: 'New versions go live through a repeatable process instead of someone copying files by hand.',
      },
      {
        title: 'Monitoring and alerts',
        text: 'Logs, health checks and spending alerts, so problems are seen before customers report them.',
      },
    ],
  },
  fit: {
    heading: 'Do you need AWS?',
    goodHeading: 'AWS is worth it when',
    good: [
      'Your app stores or processes a lot of files, images or video.',
      'Traffic changes a lot, and you want capacity to follow it.',
      'A customer or partner requires your system to run on AWS.',
      'You have outgrown a simple hosting plan.',
    ],
    otherHeading: 'Something simpler may do when',
    other: [
      'You run a company website with steady traffic. Managed hosting is cheaper to look after.',
      'Your mobile app is small and new. A ready-made backend such as Firebase can get you to launch sooner.',
      'Nobody will look after the account. AWS needs regular attention, from your team or from us.',
    ],
  },
  guide: {
    heading: 'Which AWS service does what?',
    intro:
      'AWS has a long list of services, and most products need only a few. These are the usual starting points.',
    items: [
      {
        title: 'Storing files',
        text: 'Amazon S3 keeps uploads, images, documents and backups.',
      },
      {
        title: 'Delivering content quickly',
        text: 'Amazon CloudFront keeps copies close to your visitors, so pages, images and video start sooner.',
      },
      {
        title: 'Preparing video',
        text: 'AWS Elemental MediaConvert turns one upload into versions for different screens and connection speeds.',
      },
      {
        title: 'Running your code',
        text: 'AWS Lambda runs small pieces of code only when needed. Amazon ECS or EC2 suits apps that run all the time.',
      },
      {
        title: 'Keeping data',
        text: 'Amazon RDS runs databases such as PostgreSQL and MySQL, with automatic backups.',
      },
      {
        title: 'Watching it all',
        text: 'Amazon CloudWatch collects logs and sends alerts. AWS Budgets warns you when spending passes a limit you set.',
      },
    ],
  },
  steps: [
    {
      title: 'Review',
      text: 'We look at what you run today, what it costs and what has to improve.',
    },
    {
      title: 'Design',
      text: 'You get a plan that names the services, the expected running cost and how access is controlled.',
    },
    {
      title: 'Set up and test',
      text: 'We build it next to your current system and test it before any real traffic moves.',
    },
    {
      title: 'Switch and support',
      text: 'We move traffic across, watch it closely and hand over notes your team can follow.',
    },
  ],
  questions: {
    heading: 'Questions about working with AWS',
    items: [
      {
        title: 'How much will AWS cost each month?',
        text: 'AWS charges for what you use, so it depends on traffic, storage and how much data leaves AWS. Video and downloads usually cost the most. We estimate the monthly cost before setup and add an alert so it does not surprise you.',
      },
      {
        title: 'Who owns the AWS account?',
        text: 'You do. The account is in your company’s name and AWS bills you directly. We work with our own limited access, which you can remove at any time.',
      },
      {
        title: 'Can you connect AWS to an app we already have?',
        text: 'Yes. A common first step is moving uploads and images to S3 and CloudFront, which can often be done without changing the rest of the app.',
      },
      {
        title: 'Is AWS secure?',
        text: 'AWS secures its data centres and services. How your account is set up is your side of the job: who has access, what is public and what is encrypted. We cover those settings during setup.',
      },
    ],
  },
  related: ['serverless-development', 'google-cloud-development', 'full-stack-development'],
  closing: {
    heading: 'Want to put AWS to work?',
    text: 'Tell us what you run today and what needs to improve. We will reply with questions and an estimate.',
  },
};
