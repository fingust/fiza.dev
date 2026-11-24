import type { SkillGroup, SoftSkill } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Angular',
      'React',
      'Next.js',
      'Ember.js',
    ],
  },
  { label: 'Backend', items: ['Java', 'Spring Boot', '.NET', 'PostgreSQL', 'MariaDB'] },
  { label: 'Testing', items: ['Jest', 'Jasmine', 'Karma', 'Vitest', 'Cypress', 'JUnit'] },
  { label: 'Tools', items: ['npm', 'Git', 'Webpack', 'Vite', 'Storybook', 'Claude Code'] },
  {
    label: 'Other',
    items: [
      'Bash',
      'Linux',
      'CI/CD',
      'Web Accessibility (WCAG)',
      'Atomic Design',
      'agile development (Scrum)',
    ],
  },
];

export const competencies: string[] = [
  'Developing and maintaining complex web applications.',
  'Integrating applications with backend services and third-party libraries.',
  'Collaborating with developers, designers and other stakeholders to define technical solutions.',
  'Setting up projects from scratch, including CI/CD pipelines and coding standards.',
  'Implementing automated tests, participating in code reviews and improving performance.',
  'Managing production deployments and driving continuous improvement initiatives.',
  'Using AI-assisted development tools.',
];

export const softSkills: SoftSkill[] = [
  { label: 'Communication', description: 'Clear communication with team members and clients.' },
  {
    label: 'Problem-solving',
    description: 'Analytical and proactive approach to finding solutions.',
  },
  {
    label: 'Fast learning',
    description: 'Quickly getting up to speed with new technologies and work environments.',
  },
  { label: 'Attention to detail', description: 'Careful, quality-focused approach to work.' },
  { label: 'Knowledge sharing', description: 'Mentoring new team members.' },
  { label: 'Languages', description: 'Slovenian (native), English (C1).' },
  { label: 'Driver’s license', description: 'Category B (Car).' },
];
