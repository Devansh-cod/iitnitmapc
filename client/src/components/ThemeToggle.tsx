import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
  return (
    <Button
      size="icon"
      variant="outline"
      onClick={onToggle}
      className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm"
      aria-label="Toggle theme"
      data-testid="button-theme-toggle"
    >
      {isDarkMode ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  );
}
