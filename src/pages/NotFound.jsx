import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">

      <div className="text-center max-w-lg">

        <div className="w-24 h-24 mx-auto rounded-3xl bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-bold">
          404
        </div>

        <p className="text-blue-600 font-semibold mt-8">
          PAGE NOT FOUND
        </p>

        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          We couldn't find that page
        </h1>

        <p className="text-gray-500 mt-4 leading-relaxed">
          The page you're looking for may have been
          removed, renamed, or the address may be incorrect.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">

          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            ← Back to Home
          </Link>

          <Link
            to="/doctors"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            Find a Doctor
          </Link>

        </div>

      </div>

    </div>
  );
}

export default NotFound;