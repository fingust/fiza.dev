import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/theme';
import { IconButton } from '@/shared/ui/atoms/IconButton';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const IconComponent = theme === 'dark' ? Sun : Moon;

  const label = `Switch to ${next} theme`;

  return (
    <IconButton label={label} title={label} className={styles.toggle} onClick={toggleTheme}>
      <IconComponent />
    </IconButton>
  );
}
