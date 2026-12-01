import { useState } from "react";

const STARS = [1, 2, 3, 4, 5];

function StarRating({ rating, onRate }) {
  const [hovered, setHovered] = useState(0);
  const shown = hovered || rating;

  return (
    <div className="star-rating" onMouseLeave={() => setHovered(0)}>
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= shown ? "star filled" : "star"}
          onMouseEnter={() => setHovered(star)}
          onClick={() => onRate(star)}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default StarRating;
