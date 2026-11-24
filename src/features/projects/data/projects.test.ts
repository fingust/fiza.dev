import { describe, expect, it } from 'vitest';
import { projects } from './projects';

describe('project data', () => {
  it('has unique slugs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
