import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/theme';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const IconComponent = theme === 'dark' ? Sun : Moon;

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <IconComponent />
    </button>
  );
}
