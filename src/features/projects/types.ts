export interface Project {
  /** URL-safe identifier used in /projects/:slug. */
  slug: string;
  title: string;
  /** Optional context shown next to the title, e.g. an internship. */
  context?: string;
  tech: string[];
  summary: string;
  contributions: string[];
  /** Link to the project's public source code on GitHub. */
  sourceUrl?: string;
}
