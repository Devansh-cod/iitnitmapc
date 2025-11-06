import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface FilterPanelProps {
  filters: {
    type: 'all' | 'IIT' | 'NIT';
    cutoffRange: [number, number];
  };
  onFilterChange: (filters: { type: 'all' | 'IIT' | 'NIT'; cutoffRange: [number, number] }) => void;
}

export default function FilterPanel({ filters, onFilterChange }: FilterPanelProps) {
  const handleTypeChange = (type: 'all' | 'IIT' | 'NIT') => {
    onFilterChange({ ...filters, type });
  };

  const handleCutoffChange = (value: number[]) => {
    onFilterChange({ ...filters, cutoffRange: [value[0], value[1]] });
  };

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-border">
      <h3 className="font-heading text-sm font-semibold mb-4">Filters</h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-xs text-muted-foreground mb-2 block">Institute Type</label>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={filters.type === 'all' ? 'default' : 'outline'}
              onClick={() => handleTypeChange('all')}
              className="flex-1"
              data-testid="button-filter-all"
            >
              All
            </Button>
            <Button
              size="sm"
              variant={filters.type === 'IIT' ? 'default' : 'outline'}
              onClick={() => handleTypeChange('IIT')}
              className="flex-1"
              data-testid="button-filter-iit"
            >
              IITs
            </Button>
            <Button
              size="sm"
              variant={filters.type === 'NIT' ? 'default' : 'outline'}
              onClick={() => handleTypeChange('NIT')}
              className="flex-1"
              data-testid="button-filter-nit"
            >
              NITs
            </Button>
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-2 block">
            Cutoff Range: {filters.cutoffRange[0]} - {filters.cutoffRange[1]} AIR
          </label>
          <Slider
            min={1}
            max={60000}
            step={100}
            value={filters.cutoffRange}
            onValueChange={handleCutoffChange}
            className="mt-2"
            data-testid="slider-cutoff"
          />
        </div>
      </div>
    </div>
  );
}
