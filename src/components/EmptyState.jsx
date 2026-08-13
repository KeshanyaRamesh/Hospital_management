import { Link } from "react-router-dom";

function EmptyState({
  icon = "📭",
  title = "Nothing here yet",
  message = "There is no information to display.",
  buttonText,
  buttonLink,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">

      <div className="text-6xl">
        {icon}
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mt-5">
        {title}
      </h2>

      <p className="text-gray-500 mt-3 max-w-md mx-auto">
        {message}
      </p>

      {buttonText && buttonLink && (
        <Link
          to={buttonLink}
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold mt-6 hover:bg-blue-700 transition"
        >
          {buttonText}
        </Link>
      )}

    </div>
  );
}

export default EmptyState;