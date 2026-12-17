export interface Highlight {
  value: string;
  label: string;
}

/** A fact for the CV's "Additional information" section, e.g. languages spoken. */
export interface AdditionalInfo {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedinUrl: string;
  /** Public origin without a trailing slash; link previews need absolute URLs. */
  siteUrl: string;
  /** Default description for search results and link previews. Keep under 150 characters. */
  siteDescription: string;
  professionalSummary: string;
  personalIntro: string;
  highlights: Highlight[];
  additionalInfo: AdditionalInfo[];
}
