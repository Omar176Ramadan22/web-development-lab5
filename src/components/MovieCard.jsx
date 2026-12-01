import { useState } from "react";
import StarRating from "./StarRating.jsx";

function starEmojis(rating) {
  if (rating === 0) {
    return <span className="not-rated">Not rated yet</span>;
  }
  return "⭐".repeat(rating);
}

function MovieCard({ movie, onRemove, onRate, onReview }) {
  const { id, title, rating, review } = movie;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(review);

  function saveReview() {
    onReview(id, draft.trim());
    setEditing(false);
  }

  function startEditing() {
    setDraft(review);
    setEditing(true);
  }

  return (
    <li className="movie-card">
      <div className="movie-header">
        <div>
          <h3>{title}</h3>
          <p className="emoji-stars">
            {starEmojis(rating)}
            {rating > 0 && <span className="rating-count">{rating}/5</span>}
          </p>
        </div>
        <button className="remove-btn" onClick={() => onRemove(id)}>
          Remove
        </button>
      </div>

      <div className="movie-rating">
        <span>Change rating:</span>
        <StarRating rating={rating} onRate={(stars) => onRate(id, stars)} />
      </div>

      {editing ? (
        <div className="review-editor">
          <textarea rows="2" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <div className="review-actions">
            <button className="primary-btn small" onClick={saveReview}>
              Save
            </button>
            <button className="text-btn" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="review">
          {review ? <p>“{review}”</p> : <p className="no-review">No review yet.</p>}
          <button className="text-btn" onClick={startEditing}>
            {review ? "Edit review" : "Add review"}
          </button>
        </div>
      )}
    </li>
  );
}

export default MovieCard;
