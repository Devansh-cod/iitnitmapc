import { useState } from 'react';
import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-background p-8">
        <ThemeToggle 
          isDarkMode={isDarkMode}
          onToggle={() => {
            setIsDarkMode(!isDarkMode);
            console.log('Theme toggled:', !isDarkMode ? 'dark' : 'light');
          }}
        />
        <p className="mt-4 text-foreground">
          Current theme: {isDarkMode ? 'Dark' : 'Light'}
        </p>
      </div>
    </div>
  );
}
