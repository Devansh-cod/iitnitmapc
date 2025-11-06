import { useState } from 'react';
import WishCounter from '../WishCounter';

export default function WishCounterExample() {
  const [count, setCount] = useState(42);

  return (
    <div className="min-h-screen bg-background">
      <WishCounter 
        count={count}
        onWish={() => {
          setCount(c => c + 1);
          console.log('Wish clicked! New count:', count + 1);
        }}
      />
    </div>
  );
}
