import { useState } from "react";
import MovieCard from "./MovieCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const searchMovies = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=4a3b711b&s=${query}`
      );
      const data = await res.json();

      if (data.Response === "False") {
        setError(data.Error || "No movies found");
      } else {
        setMovies(data.Search);
      }
    } catch {
      setError("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") searchMovies();
  };

  return (
    <div className={darkMode ? "body dark" : "body light"}>
      <div className="toggle-mode">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="container">
        <h2>Movie Explorer</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={searchMovies}>Search</button>
        </div>

        {loading && (
          <div className="loader"></div>
        )}

        {error && <p className="error">{error}</p>}

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
