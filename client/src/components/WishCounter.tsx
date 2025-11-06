import { useState } from 'react';
import confetti from 'canvas-confetti';

interface WishCounterProps {
  count: number;
  onWish: () => void;
}

export default function WishCounter({ count, onWish }: WishCounterProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleWish = () => {
    setIsAnimating(true);
    onWish();
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8, x: 0.9 }
    });

    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <div 
      className="fixed bottom-0 right-0 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-tl-2xl px-4 py-3 shadow-lg border-t border-l border-border z-[999]"
      data-testid="wish-counter"
    >
      <div className="text-xs text-muted-foreground">
        <a 
          href="https://leafletjs.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Leaflet
        </a>
        {' | '}
        <a 
          href="https://www.openstreetmap.org/copyright" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:underline"
        >
          © OpenStreetMap contributors
        </a>
        {' · '}
        Built by a JEE 2026 aspirant —{' '}
        <button
          onClick={handleWish}
          className={`hover:underline font-medium transition-all ${
            isAnimating ? 'text-primary scale-110' : ''
          }`}
          data-testid="button-wish-luck"
        >
          Wish me luck 🙏
        </button>
        {' '}
        <span className="font-mono" data-testid="text-wish-count">
          ({count})
        </span>
      </div>
    </div>
  );
}
