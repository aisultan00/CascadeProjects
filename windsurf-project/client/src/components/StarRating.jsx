// client/src/components/StarRating.jsx

import React, { useState } from 'react';
import { Star } from 'lucide-react';

/**
 * A component for selecting a star rating.
 */
const StarRating = ({ rating, setRating }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => setRating(ratingValue)}
              className="hidden"
            />
            <Star
              className={`cursor-pointer h-8 w-8 transition-colors ${ratingValue <= (hover || rating) ? 'text-yellow-400 fill-current' : 'text-muted-foreground'}`}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(0)}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRating;
