import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";

import MovieCard from "../components/MovieCard";
import type { Movie } from "../types/Movie";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const searchMovies = async (searchTerm?: string) => {
    const term = searchTerm ?? query;
    if (!term.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=4ba18ad4&s=${encodeURIComponent(term)}`
      );

      const data = await res.json();

      if (data.Response === "False") {
        setError(data.Error);
        setMovies([]);
      } else {
        setMovies((data.Search || []) as Movie[]);
      }
    } catch (err) {
      setError("Failed to fetch movies");
      setMovies([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    const q = searchParams.get("q") || "";
    if (q) {
      setQuery(q);
      searchMovies(q);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <h1 className="text-4xl font-bold text-center text-white mb-8">
        🎬 Search Movies
      </h1>

      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchMovies();
            }
          }}
          className="w-96 max-w-full p-3 rounded-lg bg-white text-black border border-gray-300 outline-none shadow-lg"
        />

        <button
          onClick={() => searchMovies()}
          className="bg-sky-500 hover:bg-sky-600 px-5 py-3 rounded-lg flex items-center gap-2 text-white font-medium transition"
        >
          <SearchIcon size={18} />
          Search
        </button>
      </div>

      {loading && (
        <p className="text-center text-white text-xl">Loading...</p>
      )}

      {error && (
        <p className="text-center text-red-400 text-xl mb-6">{error}</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Search;
