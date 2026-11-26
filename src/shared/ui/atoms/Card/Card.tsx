import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Element to render; pick the one that fits the content. */
  as?: 'div' | 'article' | 'section';
}

/** Surface for a self-contained block of content: border, rounded corners, padding. */
export function Card({ as: Element = 'div', className, ...props }: CardProps) {
  return <Element {...props} className={cn(styles.card, className)} />;
}
