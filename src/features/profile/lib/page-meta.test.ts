import { describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import { pageMeta } from './page-meta';

describe('pageMeta', () => {
  it('titles a section page "<section> · <name>"', () => {
    const section = 'CV';
    const description = 'About me';

    const tags = pageMeta({ section, description });

    expect(tags).toContainEqual({ title: `${section} · ${profile.name}` });
    expect(tags).toContainEqual({ name: 'description', content: description });
  });

  it('gives link previews the same title and description', () => {
    const tags = pageMeta({ section: 'CV', description: 'About me' });

    expect(tags).toContainEqual({ property: 'og:title', content: `CV · ${profile.name}` });
    expect(tags).toContainEqual({ property: 'og:description', content: 'About me' });
  });

  it('uses an absolute image URL, as crawlers need', () => {
    const image = pageMeta({ description: 'About me' }).find(
      (tag) => 'property' in tag && tag.property === 'og:image',
    );

    expect(image?.content).toMatch(/^https:\/\/[^/]+\/og-image\.png$/);
  });
});
