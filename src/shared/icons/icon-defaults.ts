import type { LucideProvider } from 'lucide-react';
import type { ComponentProps } from 'react';

// lucide-react doesn't export LucideProviderProps, so derive it from the component.
type IconDefaults = Omit<ComponentProps<typeof LucideProvider>, 'children'>;

/** Default size and stroke for every icon; individual icons override only when needed. */
export const ICON_DEFAULTS = { size: 20, strokeWidth: 1.75 } as const satisfies IconDefaults;
