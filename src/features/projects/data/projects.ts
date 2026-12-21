import type { Project } from '../types';

/** Projects of my own, with public source code. */
export const personalProjects: Project[] = [
  {
    slug: 'personal-website',
    title: 'Personal Website',
    tech: ['React', 'TypeScript', 'React Router', 'Vite', 'Vitest', 'Docker', 'Claude Code'],
    summary:
      'Designed and built this website: a multi-page React app, prerendered to static HTML and served by nginx in Docker.',
    contributions: [
      'Structured the code by feature and Atomic Design, with import boundaries enforced by linting.',
      'Built a responsive, accessible UI: focus management, reduced motion support, and light and dark themes.',
      'Set up prerendering, a strict Content Security Policy and security headers.',
      'Used Claude Code for implementation, while owning the architecture and reviewing every change.',
    ],
    sourceUrl: 'https://github.com/fingust/fiza.dev',
  },
];

/** Client and employer projects. */
export const clientProjects: Project[] = [
  {
    slug: 'course-enrollment-platform',
    title: 'Course Enrollment Platform',
    tech: ['Next.js', 'TypeScript', 'Motion', 'Storybook', 'Vitest', 'Claude Code'],
    summary:
      'A platform where people browse courses and enroll, and companies enroll their employees.',
    contributions: [
      'Built course and educator views from Figma designs, and an animated login page with Motion that respects reduced motion.',
      'Built accessible site navigation: a responsive header, mobile menu and language switcher.',
      'Wrote extensive Storybook stories, from component variants to fully mocked pages.',
      'Wrote component tests with Vitest.',
    ],
  },
  {
    slug: 'rich-text-editor',
    title: 'Rich Text Editor',
    tech: ['React', 'TypeScript', 'JavaScript', 'Tiptap', 'Cypress'],
    summary:
      'The rich text editor of a large SaaS product, one of several areas owned by separate teams.',
    contributions: [
      'Built editor extensions that integrate external services.',
      'Tied editor styling to managed presets through CSS tokens, so changing a preset updates all content that uses it.',
      "Worked around Tiptap's lifecycle and the product's custom editor architecture, and wrote mappers between Tiptap and the product's data format.",
      'Wrote Cypress end-to-end tests for each feature.',
    ],
  },
  {
    slug: 'sales-crm',
    title: 'Sales CRM',
    tech: ['React', 'TypeScript'],
    summary:
      'A CRM where sales staff manage customers, orders, subscriptions, products and shipping.',
    contributions: [
      'Implemented a full visual redesign with reusable components and styles.',
      'Refactored inherited code: smaller components, less duplication, stricter types.',
      'Moved filters into the URL, so filtered views survive a reload and can be shared.',
      'Ran weekly releases: picked QA-approved work, resolved blockers, cut release branches, deployed and handled rollbacks.',
    ],
  },
  {
    slug: 'workflow-platform',
    title: 'Workflow Platform',
    tech: ['Angular', 'TypeScript', 'Chart.js'],
    summary:
      "A large, data-heavy platform with separate workflows for several kinds of users. Joined the client's team as an additional developer to help meet deadlines.",
    contributions: [
      'Built reusable chart components on Chart.js, with consistent styling and a simpler data input than the Chart.js API.',
      'Built data tables, and large data-entry forms with validation and conditional fields based on earlier selections.',
      "Adopted the team's conventions quickly to deliver against tight deadlines.",
    ],
  },
  {
    slug: 'hr-dashboard',
    title: 'HR Dashboard',
    tech: ['Angular', 'TypeScript', 'Storybook', 'Vitest', 'Claude Code'],
    summary:
      'Internal dashboard used daily by every employee, with separate tools for admins. Maintained between client projects.',
    contributions: [
      'Upgraded Angular 14 → 15, then 16 → 22, adopting standalone components and signals and cleaning up the codebase.',
      'Migrated tests from Karma to Vitest, upgraded Storybook from 6 to 10 and cut CI memory usage.',
      'Built employee and admin features and fixed bugs.',
      'Replaced an unreliable export library with custom PDF and Excel exports behind a simple component API.',
    ],
  },
  {
    slug: 'loan-processing-app',
    title: 'Loan Processing App',
    tech: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    summary:
      'An internal app for processing loan applications: built around a large multi-step form. Joined after the MVP, in a team of four developers.',
    contributions: [
      'Flagged stability risks in the MVP frontend early, then led a two-month refactor that fixed them and left the app noticeably more responsive.',
      "Replaced NgRx with a shared form service as the single source of truth across the form's pages.",
      'Added linting, introduced strict TypeScript and removed widespread code duplication.',
      'Extended a shared component library, and contributed to the Java and Spring Boot backend.',
    ],
  },
  {
    slug: 'messaging-platform',
    title: 'Messaging Platform',
    tech: [
      'Angular',
      'TypeScript',
      'NgRx',
      'Angular Material',
      'Karma',
      'Java',
      'Spring Boot',
      'PostgreSQL',
    ],
    summary:
      'An email-style messaging platform for an organisation to communicate with its partners. Built by a team of two developers.',
    contributions: [
      'Frontend lead, also contributing to the Java and Spring Boot backend and learning software architecture from a senior developer.',
      'Designed the Angular architecture around lazy-loaded modules, SCAM and NgRx.',
      'Set up linting, Git hooks, CI/CD pipelines and logging.',
      'Integrated login with single sign-on.',
    ],
  },
  {
    slug: 'virtual-career-fair',
    title: 'Virtual Career Fair',
    context: 'Student Employment',
    tech: ['Angular', 'TypeScript', 'PrimeNG', '.NET', 'MySQL'],
    summary:
      'A virtual career fair used at a live event by companies and visitors. Visitors could walk through an illustrated fair and open each booth for videos, documents, FAQs and live chat.',
    contributions: [
      'One of three students from the internship team invited to stay on, working more independently on real client requirements with guidance from two experienced developers.',
      "Turned the designer's SVG illustrations into an interactive fair floor and booths.",
      'Built features across the stack, from the MySQL schema and the C# and .NET backend to the Angular frontend, and increasingly focused on the frontend.',
    ],
  },
  {
    slug: 'hr-management-tool',
    title: 'HR Management Tool',
    context: 'Internship',
    tech: ['Angular', 'TypeScript', 'PrimeNG', '.NET', 'MySQL'],
    summary:
      'An HR tool for managing employee leave, such as PTO requests and sick leave, built from scratch by a team of six students during a two-month internship, mentored by an experienced developer.',
    contributions: [
      'Built features end to end, from database tables through the C# and .NET backend to the Angular frontend.',
      'First experience of building software as part of a team, a big step up from university assignments, and my first time using Angular.',
    ],
  },
];
