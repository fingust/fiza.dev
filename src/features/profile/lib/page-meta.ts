import { profile } from '../data/profile';

interface PageMetaOptions {
  section?: string;
  description: string;
}

/**
 * Title, description and link-preview (Open Graph) tags for a page's `meta` export. The title
 * is "<section> · <name>", or "<name> · <job title>" without a section.
 */
export function pageMeta({ section, description }: PageMetaOptions) {
  const title = section ? `${section} · ${profile.name}` : `${profile.name} · ${profile.title}`;
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    // Crawlers don't resolve relative URLs, so the image needs the full origin.
    { property: 'og:image', content: `${profile.siteUrl}/og-image.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${profile.name}, ${profile.title}` },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}
