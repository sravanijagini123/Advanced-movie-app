import { Link } from "react-router-dom";
import { Film, Calendar } from "lucide-react";

import type { Movie } from "../types/Movie";

type Props = {
  movie: Movie;
};

function MovieCard({ movie }: Props) {
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/400x600?text=No+Image";

  return (
    <div
      className="
        bg-slate-900
        rounded-3xl
        overflow-hidden
        shadow-xl
        hover:-translate-y-3
        hover:shadow-sky-500/20
        transition-all
        duration-300
        border
        border-slate-800
      "
    >
      <img
        src={poster}
        alt={movie.Title}
        className="
          w-full
          h-[420px]
          object-cover
        "
      />

      <div className="p-5">

        <h3
          className="
            text-white
            text-xl
            font-bold
            mb-2
            line-clamp-1
          "
        >
          {movie.Title}
        </h3>

        <div
          className="
            flex
            items-center
            gap-2
            text-gray-400
            mb-4
          "
        >
          <Calendar size={16} />
          <span>{movie.Year}</span>
        </div>

        <Link to={`/movie/${movie.imdbID}`}>
          <button
            className="
              w-full
              bg-sky-500
              hover:bg-sky-600
              text-white
              py-3
              rounded-xl
              flex
              justify-center
              items-center
              gap-2
              font-medium
              transition
            "
          >
            <Film size={18} />
            View Details
          </button>
        </Link>

      </div>
    </div>
  );
}

export default MovieCard;