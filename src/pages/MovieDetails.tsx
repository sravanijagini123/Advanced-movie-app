import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  Star,
  Calendar,
  Users,
  Clapperboard,
  Clock,
} from "lucide-react";

import type { MovieDetailsType } from "../types/Movie";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] =
    useState<MovieDetailsType | null>(null);

  useEffect(() => {
    fetchMovie();
  }, []);

  const fetchMovie = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=4ba18ad4&i=${id}`
    );

    const data = await res.json();
    setMovie(data);
  };

  if (!movie) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="h-14 w-14 rounded-full border-4 border-sky-400 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-6 py-10">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

        <div>
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="rounded-3xl shadow-2xl w-full"
          />
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">

          <h1 className="text-4xl font-bold mb-6">
            {movie.Title}
          </h1>

          <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full mb-6">
            <Star size={18} />
            {movie.imdbRating}
          </div>

          <div className="space-y-4">

            <p className="flex items-center gap-3">
              <Calendar />
              {movie.Year}
            </p>

            <p className="flex items-center gap-3">
              <Clock />
              {movie.Runtime}
            </p>

            <p className="flex items-center gap-3">
              <Clapperboard />
              {movie.Genre}
            </p>

            <p className="flex items-center gap-3">
              <Users />
              {movie.Actors}
            </p>

          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-3">
              Plot
            </h3>

            <p className="text-gray-300 leading-relaxed">
              {movie.Plot}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default MovieDetails;