import { Link, useLocation } from "react-router-dom";
import { Home, Search, Film } from "lucide-react";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-slate-950/80 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <Film
            size={30}
            className="text-sky-400"
          />

          <h1 className="text-2xl font-bold text-white">
            Movie Explorer
          </h1>
        </Link>

        {/* Navigation */}
        <div className="flex gap-6">

          <Link
            to="/"
            className={`flex items-center gap-2 transition font-medium ${
              location.pathname === "/"
                ? "text-sky-400"
                : "text-gray-300 hover:text-sky-400"
            }`}
          >
            <Home size={18} />
            Home
          </Link>

          <Link
            to="/search"
            className={`flex items-center gap-2 transition font-medium ${
              location.pathname === "/search"
                ? "text-sky-400"
                : "text-gray-300 hover:text-sky-400"
            }`}
          >
            <Search size={18} />
            Search
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;