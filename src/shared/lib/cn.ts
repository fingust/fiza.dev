/**
 * Joins class names, skipping falsy values.
 * Covers `condition && className`; install `clsx` dependency if object or array syntax is ever needed.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
