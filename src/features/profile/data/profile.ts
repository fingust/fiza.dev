import type { Profile } from '../types';

/** Personal details live in this one file. Replace the placeholders before deploying. */
export const profile: Profile = {
  name: 'My Name',
  title: 'Software Engineer',
  location: 'Maribor, Slovenia',
  email: 'my@mail.com',
  linkedinUrl: 'https://linkedin.com/my-profile-link',
  // phone: '+386 12 345 678', // uncomment to show the phone number publicly
  siteDescription:
    'Software Engineer focused on maintainable, scalable web applications. CV and selected projects.',
  summary:
    'Software Engineer with 6+ years of professional experience building web applications of varying scale, primarily using Angular and React with some experience in backend development. Experienced in developing maintainable and scalable application architectures, taking a proactive approach to problem-solving and collaborating with others. Passionate about exploring new technologies and continuously expanding technical skills.',
  about:
    "I enjoy building well-structured software, solving technical problems and finding practical solutions to complex challenges. I value maintainability, thoughtful design and collaboration, and enjoy working with different technologies and exploring new approaches. I'm always interested in learning something new and expanding my skills.",
  highlights: [
    { value: '6+', label: 'years of professional experience' },
    { value: 'Angular & React', label: 'primary frontend frameworks' },
    { value: 'Full stack', label: 'with Java, Spring Boot and .NET' },
  ],
};
