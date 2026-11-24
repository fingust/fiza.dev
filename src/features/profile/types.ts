export interface Highlight {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedinUrl: string;
  /** Optional on purpose: leave undefined to keep the number off the public site. */
  phone?: string;
  /** Default description for search results and link previews. Keep under 150 characters. */
  siteDescription: string;
  /** Short professional summary (CV "Profile" section). */
  summary: string;
  /** Personal "About" text (portfolio). */
  about: string;
  highlights: Highlight[];
}
