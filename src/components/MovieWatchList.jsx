import { useEffect, useState } from "react";
import AddMovieForm from "./AddMovieForm.jsx";
import MovieCard from "./MovieCard.jsx";

const STORAGE_KEY = "movie-watch-list";

function loadMovies() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function MovieWatchList() {
  const [movies, setMovies] = useState(loadMovies);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  function addMovie(movie) {
    setMovies([...movies, { id: Date.now(), ...movie }]);
  }

  function removeMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  function rateMovie(id, rating) {
    setMovies(movies.map((movie) => (movie.id === id ? { ...movie, rating } : movie)));
  }

  function reviewMovie(id, review) {
    setMovies(movies.map((movie) => (movie.id === id ? { ...movie, review } : movie)));
  }

  const rated = movies.filter((movie) => movie.rating > 0);
  const average =
    rated.length > 0
      ? (rated.reduce((sum, movie) => sum + movie.rating, 0) / rated.length).toFixed(1)
      : null;

  return (
    <section className="card">
      <h1>🎬 Movie Watch List</h1>
      <p className="subtitle">Save the movies you watch, rate them and leave a review.</p>

      <AddMovieForm onAdd={addMovie} />

      <div className="list-header">
        <h2>
          My movies <span className="count">({movies.length})</span>
        </h2>
        {average && <span className="average">Average: ⭐ {average}</span>}
      </div>

      {movies.length === 0 ? (
        <p className="empty">No movies yet — add the first one above.</p>
      ) : (
        <ul className="movie-list">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onRemove={removeMovie}
              onRate={rateMovie}
              onReview={reviewMovie}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default MovieWatchList;
