import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/theme';
import { IconButton } from '@/shared/ui/atoms/IconButton';
import { IconSwap } from '@/shared/ui/atoms/IconSwap';
import { Tooltip } from '@/shared/ui/atoms/Tooltip';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';

  const label = `Switch to ${next} theme`;

  return (
    <Tooltip content={label}>
      <IconButton label={label} onClick={toggleTheme}>
        <IconSwap first={<Moon />} second={<Sun />} isSwapped={theme === 'dark'} />
      </IconButton>
    </Tooltip>
  );
}
