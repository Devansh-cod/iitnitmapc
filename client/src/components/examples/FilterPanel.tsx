import { useState } from 'react';
import FilterPanel from '../FilterPanel';

export default function FilterPanelExample() {
  const [filters, setFilters] = useState<{
    type: 'all' | 'IIT' | 'NIT';
    cutoffRange: [number, number];
  }>({
    type: 'all',
    cutoffRange: [1, 60000]
  });

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-xs">
        <FilterPanel 
          filters={filters}
          onFilterChange={(newFilters) => {
            console.log('Filters changed:', newFilters);
            setFilters(newFilters);
          }}
        />
      </div>
    </div>
  );
}
