import { LucideProvider } from 'lucide-react';
import { ThemeProvider } from '@/shared/theme';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';
import '@/shared/styles/global.css';

export function App() {
  return (
    <ThemeProvider>
      {/* App-wide icon defaults; individual icons override only when needed. */}
      <LucideProvider size={20} strokeWidth={1.75}>
        <main>
          <h1>Portfolio coming soon</h1>
          <ThemeToggle />
        </main>
      </LucideProvider>
    </ThemeProvider>
  );
}
