import { Link } from "react-router-dom";
import { Film, Search, Star } from "lucide-react";

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-12">
      <div className="max-w-6xl mx-auto flex flex-col gap-10 md:flex-row items-center">
        <div className="space-y-6 md:w-1/2">
          <div className="inline-flex items-center gap-3 rounded-full bg-sky-500/10 px-4 py-2 text-sky-300 text-sm">
            <Film size={18} />
            Discover your next favorite movie
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Movie Explorer
          </h1>

          <p className="max-w-xl text-slate-300 text-lg leading-relaxed">
            Search movies, view details, and browse the latest titles all in one place.
            Start exploring the film library with a single search.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/search"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-white font-semibold shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition"
            >
              <Search size={18} />
              Search Movies
            </Link>

            <Link
              to="/search?q=Inception"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3 text-slate-200 hover:border-slate-500 hover:text-white transition"
            >
              <Star size={18} />
              Explore Trending
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] bg-slate-900 p-8 shadow-2xl shadow-slate-950/40 md:w-1/2">
          <div className="h-96 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-slate-900 to-slate-950 p-8 flex flex-col justify-between">
            <div>
              <p className="text-slate-400 uppercase tracking-[0.3em] text-xs">
                Welcome to Movie Explorer
              </p>
              <h2 className="text-4xl font-bold mt-6">
                Find movies by title, year, or genre.
              </h2>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="text-slate-400 text-sm">Latest search</p>
                <p className="text-white font-semibold">Inception</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-4">
                <p className="text-slate-400 text-sm">Top rated</p>
                <p className="text-white font-semibold">The Shawshank Redemption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
