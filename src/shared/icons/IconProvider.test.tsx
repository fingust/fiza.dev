import { render } from '@testing-library/react';
import { Sun } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { ICON_DEFAULTS } from './icon-defaults';
import { IconProvider } from './IconProvider';

describe('IconProvider', () => {
  it('applies the icon defaults to icons inside it', () => {
    const { container } = render(
      <IconProvider>
        <Sun />
      </IconProvider>,
    );
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('width', String(ICON_DEFAULTS.size));
    expect(svg).toHaveAttribute('stroke-width', String(ICON_DEFAULTS.strokeWidth));
  });
});
