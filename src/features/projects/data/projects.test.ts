import { describe, expect, it } from 'vitest';
import { clientProjects, personalProjects } from './projects';

describe('project data', () => {
  it('has unique slugs', () => {
    const slugs = [...personalProjects, ...clientProjects].map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
