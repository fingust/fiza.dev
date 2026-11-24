export interface Job {
  role: string;
  company: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface Education {
  qualification: string;
  institution: string;
  url?: string;
  start: string;
  end: string;
}
