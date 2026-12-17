import type { Profile } from '../types';

/** Personal details and copy about me live in this one file. */
export const profile: Profile = {
  name: 'Žan Fingušt',
  title: 'Software Engineer',
  location: 'Maribor, Slovenia',
  email: 'contact@fiza.dev',
  linkedinUrl: 'https://linkedin.com/in/zan-fingust',
  siteUrl: 'https://fiza.dev',
  siteDescription:
    'Software engineer focused on maintainable, scalable web applications. CV and selected projects.',
  professionalSummary:
    'Software engineer with 6+ years of professional experience building web applications of varying scale, primarily using Angular and React with some experience in backend development. Skilled in developing maintainable and scalable application architectures, taking a proactive approach to problem-solving and collaborating with others. Passionate about exploring new technologies and continuously expanding technical skills.',
  personalIntro:
    "I enjoy building well-structured software, solving technical problems and finding practical solutions to complex challenges. I value maintainability, thoughtful design and collaboration. I like working with different technologies and exploring new approaches, and I'm always interested in learning something new and expanding my skills.",
  highlights: [
    {
      value: '6+ years of experience',
      label: 'Building and maintaining web applications for clients across several industries.',
    },
    {
      value: 'Frontend focus',
      label: 'Built UIs from components to architecture in Angular, React, Next.js and Ember.js.',
    },
    {
      value: 'Backend background',
      label: 'Built features in Java, Spring Boot and .NET.',
    },
  ],
  additionalInfo: [
    { label: 'Languages', value: 'Slovenian (native), English (C1).' },
    { label: 'Driver’s license', value: 'Category B (Car).' },
  ],
};
