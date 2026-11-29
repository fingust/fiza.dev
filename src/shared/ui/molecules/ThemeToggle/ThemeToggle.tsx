import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/theme';
import { IconButton } from '@/shared/ui/atoms/IconButton';
import { IconSwap } from '@/shared/ui/atoms/IconSwap';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';

  const label = `Switch to ${next} theme`;

  return (
    <IconButton label={label} title={label} onClick={toggleTheme}>
      <IconSwap first={<Moon />} second={<Sun />} isSwapped={theme === 'dark'} />
    </IconButton>
  );
}
