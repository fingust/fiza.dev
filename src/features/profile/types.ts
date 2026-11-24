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
  /** Default description for search results and link previews. Keep under 150 characters. */
  siteDescription: string;
  professionalSummary: string;
  personalIntro: string;
  highlights: Highlight[];
}
