export type Tech =
  | 'React'
  | 'Next.js'
  | 'Angular'
  | 'TypeScript'
  | 'JavaScript'
  | 'React Router'
  | 'Vite'
  | 'Vitest'
  | 'Karma'
  | 'Cypress'
  | 'Storybook'
  | 'Motion'
  | 'Tiptap'
  | 'Chart.js'
  | 'NgRx'
  | 'Angular Material'
  | 'PrimeNG'
  | 'Java'
  | 'Spring Boot'
  | '.NET'
  | 'PostgreSQL'
  | 'MySQL'
  | 'Docker'
  | 'Claude Code';

export interface Project {
  /** URL-safe identifier used in /projects/:slug. */
  slug: string;
  title: string;
  /** Optional context shown next to the title, e.g. an internship. */
  context?: string;
  tech: Tech[];
  summary: string;
  contributions: string[];
  /** Link to the project's public source code on GitHub. */
  sourceUrl?: string;
}
