import type { Education, Job } from '../types';

export const jobs: Job[] = [
  {
    role: 'Software Engineer',
    company: 'Agiledrop',
    start: 'October 2022',
    end: 'December 2026',
    highlights: [
      'Built Angular, React and Next.js applications for clients across several industries, and internal tools between client projects.',
      'Joined existing teams and codebases, adapting quickly to their conventions.',
      'Gained hands-on experience with Ember.js.',
      'Took an active role in application architecture and managed production deployments.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'FlawlessCode',
    start: 'March 2020',
    end: 'October 2022',
    highlights: [
      "Started with the internship required for my bachelor's degree, then joined full-time in October 2020.",
      'Developed backend features using C# and .NET.',
      'Led frontend development in Angular and contributed to Java and Spring Boot backends for enterprise clients.',
    ],
  },
];

export const education: Education[] = [
  {
    qualification: "Bachelor's degree in Computer Science",
    institution: 'Faculty of Electrical Engineering and Computer Science',
    url: 'https://feri.um.si/',
    start: '2017',
    end: '2020',
  },
  {
    qualification: 'Computer Technician',
    institution: 'Secondary Electrical and Computer School',
    url: 'https://www.sers.si/',
    start: '2013',
    end: '2017',
  },
];
