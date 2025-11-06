import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Institute } from './MapView';

interface InfoCardProps {
  institute: Institute;
  onClose: () => void;
}

export default function InfoCard({ institute, onClose }: InfoCardProps) {
  return (
    <div 
      className="fixed top-4 right-4 w-full max-w-md z-[1000] animate-in slide-in-from-right-5 duration-400"
      data-testid={`info-card-${institute.id}`}
    >
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-border">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover-elevate active-elevate-2 bg-muted transition-transform hover:scale-110"
          aria-label="Close"
          data-testid="button-close-info"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-3">
          <Badge 
            variant={institute.type === 'IIT' ? 'default' : 'secondary'}
            className="mb-2"
            data-testid={`badge-${institute.type.toLowerCase()}`}
          >
            {institute.short}
          </Badge>
        </div>

        <h2 className="font-heading text-xl font-semibold mb-1 pr-8" data-testid="text-institute-name">
          {institute.name}
        </h2>
        <p className="text-sm text-muted-foreground mb-4" data-testid="text-location">
          {institute.location}
        </p>

        <div className="border-t border-border my-4" />

        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-muted-foreground">NIRF 2025 Rank:</span>
            <span className="font-mono text-2xl font-semibold text-primary" data-testid="text-nirf-rank">
              #{institute.nirf}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-sm text-muted-foreground block">CSE Cutoff (Open, Gender-Neutral):</span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-medium" data-testid="text-cutoff-range">
                {institute.cse_open} - {institute.cse_close}
              </span>
              <span className="text-xs text-muted-foreground">AIR</span>
            </div>
          </div>
        </div>

        <Button 
          className="w-full mt-6" 
          onClick={() => console.log('More info clicked for', institute.id)}
          data-testid="button-more-info"
        >
          More Info
        </Button>
      </div>
    </div>
  );
}
