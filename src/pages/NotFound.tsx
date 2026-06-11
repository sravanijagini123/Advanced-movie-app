import { Link } from "react-router-dom";
import { Home } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center text-center px-6">

      <h1 className="text-9xl font-extrabold text-sky-500">
        404
      </h1>

      <h2 className="text-4xl text-white mt-4 mb-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 text-lg max-w-md mb-8">
        The page you're looking for doesn't exist
        or has been moved.
      </p>

      <Link to="/">
        <button
          className="
            bg-sky-500
            hover:bg-sky-600
            px-6
            py-3
            rounded-xl
            text-white
            flex
            items-center
            gap-2
            font-semibold
            transition
          "
        >
          <Home size={18} />
          Go Home
        </button>
      </Link>

    </div>
  );
}

export default NotFound;