import { profile } from '../data/profile';

interface PageMetaOptions {
  section?: string;
  description: string;
}

/**
 * Title and description tags for a page's `meta` export. The title is "<section> · <name>",
 * or "<name> · <job title>" without a section.
 */
export function pageMeta({ section, description }: PageMetaOptions) {
  const title = section ? `${section} · ${profile.name}` : `${profile.name} · ${profile.title}`;
  return [{ title }, { name: 'description', content: description }];
}
