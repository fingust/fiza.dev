import { describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import { pageMeta } from './page-meta';

describe('pageMeta', () => {
  it('titles a section page "<section> · <name>"', () => {
    const section = 'CV';
    const description = 'About me';

    expect(pageMeta({ section, description })).toEqual([
      { title: `${section} · ${profile.name}` },
      { name: 'description', content: description },
    ]);
  });
});
