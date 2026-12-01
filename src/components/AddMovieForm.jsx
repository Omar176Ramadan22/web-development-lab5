import { useState } from "react";
import StarRating from "./StarRating.jsx";

function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === "") {
      return;
    }

    onAdd({ title: title.trim(), rating, review: review.trim() });

    setTitle("");
    setRating(0);
    setReview("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="form-rating">
        <span>Your rating:</span>
        <StarRating rating={rating} onRate={setRating} />
      </div>

      <textarea
        placeholder="Write a short review (optional)"
        rows="2"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <button type="submit" className="primary-btn">
        Add movie
      </button>
    </form>
  );
}

export default AddMovieForm;
