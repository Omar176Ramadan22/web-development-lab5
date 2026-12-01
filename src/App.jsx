import { useState } from "react";
import MovieWatchList from "./components/MovieWatchList.jsx";
import CommentsSection from "./components/CommentsSection.jsx";

function App() {
  const [page, setPage] = useState("movies");

  return (
    <div className="app">
      <nav className="tabs">
        <button
          className={page === "movies" ? "tab active" : "tab"}
          onClick={() => setPage("movies")}
        >
          🎬 Movie Watch List
        </button>
        <button
          className={page === "comments" ? "tab active" : "tab"}
          onClick={() => setPage("comments")}
        >
          💬 Comments
        </button>
      </nav>

      {page === "movies" ? <MovieWatchList /> : <CommentsSection />}
    </div>
  );
}

export default App;
