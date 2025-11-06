import { useState, useEffect, useCallback } from 'react';
import MapView, { type Institute } from '@/components/MapView';
import InfoCard from '@/components/InfoCard';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';
import WishCounter from '@/components/WishCounter';
import ThemeToggle from '@/components/ThemeToggle';
import institutesData from '@/data/institutes.json';

export default function MapPage() {
  const [selectedInstitute, setSelectedInstitute] = useState<Institute | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishCount, setWishCount] = useState(1247);
  const [filters, setFilters] = useState<{
    type: 'all' | 'IIT' | 'NIT';
    cutoffRange: [number, number];
  }>({
    type: 'all',
    cutoffRange: [1, 60000]
  });

  const institutes = institutesData as Institute[];

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleThemeToggle = useCallback(() => {
    setIsDarkMode(prev => {
      const newValue = !prev;
      if (newValue) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newValue;
    });
  }, []);

  const handleWish = useCallback(() => {
    setWishCount(prev => prev + 1);
    console.log('Wish clicked! New count:', wishCount + 1);
  }, [wishCount]);

  const handleInstituteClick = useCallback((institute: Institute) => {
    setSelectedInstitute(institute);
  }, []);

  const handleSearchSelect = useCallback((institute: Institute | null) => {
    if (institute) {
      setSelectedInstitute(institute);
    }
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <MapView
        institutes={institutes}
        onInstituteClick={handleInstituteClick}
        isDarkMode={isDarkMode}
        filters={filters}
        searchQuery={searchQuery}
      />

      <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-4">
        <SearchBar
          institutes={institutes}
          onSelect={handleSearchSelect}
          onSearchChange={setSearchQuery}
        />
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
        />
      </div>

      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-4">
        <ThemeToggle
          isDarkMode={isDarkMode}
          onToggle={handleThemeToggle}
        />
      </div>

      {selectedInstitute && (
        <InfoCard
          institute={selectedInstitute}
          onClose={() => setSelectedInstitute(null)}
        />
      )}

      <WishCounter
        count={wishCount}
        onWish={handleWish}
      />
    </div>
  );
}
