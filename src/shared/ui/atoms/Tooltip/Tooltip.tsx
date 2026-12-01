import type { ComponentProps, ReactNode } from 'react';
import { Focusable, Tooltip as AriaTooltip, TooltipTrigger } from 'react-aria-components';
import styles from './Tooltip.module.css';

interface TooltipProps {
  /** Text shown in the tooltip. */
  content: ReactNode;
  /** The trigger: a focusable element, or a component that passes its props and ref through. */
  children: ComponentProps<typeof Focusable>['children'];
  /** Closes the tooltip when the trigger is pressed; turn off to show a result in it. @default true */
  closeOnPress?: boolean;
}

/** Shows `content` next to its trigger on hover and keyboard focus; Escape closes it. */
export function Tooltip({ content, children, closeOnPress = true }: TooltipProps) {
  return (
    <TooltipTrigger delay={350} closeDelay={200} shouldCloseOnPress={closeOnPress}>
      <Focusable>{children}</Focusable>
      <AriaTooltip offset={6} className={styles.tooltip}>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
