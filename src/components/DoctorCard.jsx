import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  const getInitials = () => {
    return doctor.name
      .split(" ")
      .slice(1, 3)
      .map((name) => name[0])
      .join("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">

      {/* Top Section */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-7">

        <div className="flex items-start justify-between">

          {/* Doctor Avatar */}
          <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg group-hover:scale-105 transition-transform">
            {getInitials()}
          </div>

          {/* Availability */}
          {doctor.available ? (
            <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              ● Available
            </span>
          ) : (
            <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full">
              ● Unavailable
            </span>
          )}

        </div>

      </div>

      {/* Doctor Information */}
      <div className="p-6">

        <div className="flex items-start justify-between gap-3">

          <div>

            <h3 className="text-xl font-bold text-gray-900">
              {doctor.name}
            </h3>

            <p className="text-blue-600 font-semibold mt-1">
              {doctor.specialty}
            </p>

          </div>

          <div className="flex items-center gap-1 bg-yellow-50 px-2.5 py-1 rounded-lg">

            <span>
              ⭐
            </span>

            <span className="font-bold text-gray-800 text-sm">
              {doctor.rating}
            </span>

          </div>

        </div>

        {/* Details */}
        <div className="mt-5 space-y-3">

          <div className="flex items-center gap-3 text-gray-600">

            <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              📍
            </span>

            <div>
              <p className="text-xs text-gray-400">
                Location
              </p>

              <p className="text-sm font-medium text-gray-700">
                {doctor.location}
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 text-gray-600">

            <span className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
              💼
            </span>

            <div>
              <p className="text-xs text-gray-400">
                Experience
              </p>

              <p className="text-sm font-medium text-gray-700">
                {doctor.experience}
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 text-gray-600">

            <span className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
              💰
            </span>

            <div>
              <p className="text-xs text-gray-400">
                Consultation Fee
              </p>

              <p className="text-sm font-bold text-gray-900">
                Rs. {doctor.fee}
              </p>
            </div>

          </div>

        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed mt-5 line-clamp-2">
          {doctor.description}
        </p>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">

          <Link
            to={`/doctors/${doctor.id}`}
            className="text-center border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            View Profile
          </Link>

          {doctor.available ? (
            <Link
              to={`/book-appointment?doctor=${doctor.id}`}
              className="text-center bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Book Now
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="bg-gray-200 text-gray-400 py-3 rounded-xl font-semibold cursor-not-allowed"
            >
              Unavailable
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default DoctorCard;