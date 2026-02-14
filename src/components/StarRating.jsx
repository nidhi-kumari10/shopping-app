import React from "react";

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => {
        if (i < fullStars) {
          return <span key={i} className="text-yellow-400 text-3xl">★</span>;
        }
        if (i === fullStars && halfStar) {
          return <span key={i} className="text-yellow-400 text-3xl">☆</span>;
        }
        return <span key={i} className="text-gray-300 text-3xl">★</span>;
      })}
    </div>
  );
};

export default StarRating;
