// client/src/components/ReviewItem.jsx

import React from 'react';
import { Star } from 'lucide-react';

/**
 * A component to display a single course review.
 * Shows the rating as stars.
 */
const ReviewItem = ({ review }) => {
  return (
    <div className="p-4 bg-card rounded-lg shadow-soft">
      <div className="flex items-center mb-2">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground'}`}
            />
          ))}
        </div>
        <p className="ml-4 font-bold text-foreground">{review.student.name}</p>
      </div>
      <p className="text-muted-foreground">{review.text}</p>
    </div>
  );
};

export default ReviewItem;
