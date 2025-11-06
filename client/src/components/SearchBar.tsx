import { Search, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import Fuse from 'fuse.js';
import type { Institute } from './MapView';

interface SearchBarProps {
  institutes: Institute[];
  onSelect: (institute: Institute | null) => void;
  onSearchChange: (query: string) => void;
}

export default function SearchBar({ institutes, onSelect, onSearchChange }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<Institute[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const fuse = useRef(new Fuse(institutes, {
    keys: ['name', 'short', 'location', 'type'],
    threshold: 0.3,
  }));

  useEffect(() => {
    fuse.current = new Fuse(institutes, {
      keys: ['name', 'short', 'location', 'type'],
      threshold: 0.3,
    });
  }, [institutes]);

  useEffect(() => {
    if (query.trim()) {
      const searchResults = fuse.current.search(query).map(result => result.item);
      setResults(searchResults.slice(0, 5));
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
    onSearchChange(query);
  }, [query, onSearchChange]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (institute: Institute) => {
    setQuery(institute.name);
    setShowResults(false);
    onSelect(institute);
  };

  const handleClear = () => {
    setQuery('');
    setShowResults(false);
    onSelect(null);
  };

  return (
    <div className="relative w-full md:w-96" ref={wrapperRef}>
      <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-xl shadow-lg border border-border">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowResults(true)}
          placeholder="Search IIT/NIT by name or city..."
          className="w-full pl-11 pr-11 py-3 bg-transparent border-0 outline-none text-sm placeholder:text-muted-foreground"
          data-testid="input-search"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center hover-elevate rounded-full"
            aria-label="Clear search"
            data-testid="button-clear-search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-popover backdrop-blur-md rounded-xl shadow-xl border border-popover-border overflow-hidden z-50">
          {results.map((institute) => (
            <button
              key={institute.id}
              onClick={() => handleSelect(institute)}
              className="w-full px-4 py-3 text-left hover-elevate active-elevate-2 border-b border-border last:border-b-0"
              data-testid={`search-result-${institute.id}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{institute.name}</div>
                  <div className="text-xs text-muted-foreground">{institute.location}</div>
                </div>
                <div className="text-xs font-mono text-muted-foreground">
                  #{institute.nirf}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
