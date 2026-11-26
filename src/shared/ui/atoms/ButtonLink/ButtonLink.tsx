import { Link, type LinkProps } from 'react-router';
import { cn } from '@/shared/lib/cn';
import buttonStyles from '@/shared/styles/button.module.css';

interface ButtonLinkProps extends LinkProps {
  variant?: 'primary' | 'secondary';
}

/** Link styled as a button. */
export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link {...props} className={cn(buttonStyles.button, buttonStyles[variant], className)} />;
}
