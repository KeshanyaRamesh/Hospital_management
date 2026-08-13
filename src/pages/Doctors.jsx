import { Link } from "react-router-dom";
import { useState } from "react";

function Doctors() {
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("All");

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Wilson",
      specialization: "Cardiologist",
      experience: "12 Years",
      location: "MediCare Medical Center",
      rating: "4.9",
      patients: "1,200+",
      available: true,
      initials: "SW",
      fee: "Rs. 4,000",
    },
    {
      id: 2,
      name: "Dr. Michael Brown",
      specialization: "Neurologist",
      experience: "10 Years",
      location: "MediCare Medical Center",
      rating: "4.8",
      patients: "980+",
      available: true,
      initials: "MB",
      fee: "Rs. 4,500",
    },
    {
      id: 3,
      name: "Dr. Emily Johnson",
      specialization: "Dermatologist",
      experience: "8 Years",
      location: "MediCare Medical Center",
      rating: "4.9",
      patients: "850+",
      available: true,
      initials: "EJ",
      fee: "Rs. 3,500",
    },
    {
      id: 4,
      name: "Dr. David Miller",
      specialization: "Pediatrician",
      experience: "15 Years",
      location: "MediCare Medical Center",
      rating: "4.7",
      patients: "1,500+",
      available: true,
      initials: "DM",
      fee: "Rs. 4,000",
    },
    {
      id: 5,
      name: "Dr. Olivia Davis",
      specialization: "Gynecologist",
      experience: "11 Years",
      location: "MediCare Medical Center",
      rating: "4.8",
      patients: "1,050+",
      available: true,
      initials: "OD",
      fee: "Rs. 4,500",
    },
    {
      id: 6,
      name: "Dr. James Anderson",
      specialization: "Orthopedic",
      experience: "13 Years",
      location: "MediCare Medical Center",
      rating: "4.8",
      patients: "1,300+",
      available: false,
      initials: "JA",
      fee: "Rs. 5,000",
    },
  ];

  const specializations = [
    "All",
    "Cardiologist",
    "Neurologist",
    "Dermatologist",
    "Pediatrician",
    "Gynecologist",
    "Orthopedic",
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesSpecialization =
      specialization === "All" ||
      doctor.specialization === specialization;

    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* =====================================================
          HERO / HEADER
      ===================================================== */}

      <section className="bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 text-white">

        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              <span>👨‍⚕️</span>
              Trusted Healthcare Professionals
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Find the right doctor

              <span className="block text-blue-100">
                for your healthcare needs.
              </span>
            </h1>

            <p className="text-blue-100 text-lg mt-5 leading-relaxed max-w-2xl">
              Browse our qualified specialists, compare their
              expertise, and book an appointment that works for you.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH + FILTER
      ===================================================== */}

      <section className="relative -mt-8">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5">

            <div className="grid lg:grid-cols-[1fr_260px] gap-4">

              {/* Search */}

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                  🔍
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by doctor name or specialization..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />

              </div>


              {/* Specialization */}

              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >

                {specializations.map((item) => (
                  <option key={item} value={item}>
                    {item === "All"
                      ? "All Specializations"
                      : item}
                  </option>
                ))}

              </select>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DOCTORS
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Results Header */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">

          <div>

            <p className="text-blue-600 font-semibold text-sm">
              OUR SPECIALISTS
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Available Doctors
            </h2>

            <p className="text-gray-500 mt-2">
              {filteredDoctors.length} doctor
              {filteredDoctors.length !== 1 ? "s" : ""} found
            </p>

          </div>


          {(search || specialization !== "All") && (

            <button
              onClick={() => {
                setSearch("");
                setSpecialization("All");
              }}
              className="text-blue-600 font-semibold text-sm hover:text-blue-700"
            >
              Clear filters
            </button>

          )}

        </div>


        {/* =====================================================
            DOCTOR GRID
        ===================================================== */}

        {filteredDoctors.length > 0 ? (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredDoctors.map((doctor) => (

              <div
                key={doctor.id}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden"
              >

                {/* Card Content */}

                <div className="p-6">

                  {/* Doctor Header */}

                  <div className="flex items-start justify-between">

                    <div className="flex items-center gap-4">

                      {/* Avatar */}

                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center text-lg font-bold shadow-md">
                        {doctor.initials}
                      </div>


                      {/* Name */}

                      <div>

                        <h3 className="font-bold text-gray-900 text-lg">
                          {doctor.name}
                        </h3>

                        <p className="text-blue-600 font-medium text-sm mt-1">
                          {doctor.specialization}
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* Availability */}

                  <div className="mt-5">

                    {doctor.available ? (

                      <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold">

                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>

                        Available for appointments

                      </span>

                    ) : (

                      <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-500 px-3 py-1.5 rounded-full text-xs font-semibold">

                        <span className="w-2 h-2 bg-gray-400 rounded-full"></span>

                        Currently unavailable

                      </span>

                    )}

                  </div>


                  {/* =================================================
                      DETAILS
                  ================================================= */}

                  <div className="mt-6 space-y-3">

                    {/* Experience */}

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">
                        Experience
                      </span>

                      <span className="font-semibold text-gray-800">
                        {doctor.experience}
                      </span>

                    </div>


                    {/* Patients */}

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">
                        Patients
                      </span>

                      <span className="font-semibold text-gray-800">
                        {doctor.patients}
                      </span>

                    </div>


                    {/* Rating */}

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">
                        Rating
                      </span>

                      <span className="font-semibold text-gray-800">
                        ⭐ {doctor.rating}
                      </span>

                    </div>


                    {/* Consultation Fee */}

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">
                        Consultation
                      </span>

                      <span className="font-bold text-blue-600">
                        {doctor.fee}
                      </span>

                    </div>

                  </div>


                  {/* Location */}

                  <div className="border-t border-gray-100 mt-6 pt-5">

                    <p className="text-sm text-gray-500 flex items-center gap-2">
                      📍 {doctor.location}
                    </p>

                  </div>

                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="bg-gray-50 border-t border-gray-100 p-5 flex gap-3">

                  <Link
                    to={`/doctors/${doctor.id}`}
                    className="flex-1 text-center border border-gray-200 bg-white text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-100 transition"
                  >
                    View Profile
                  </Link>

                  <Link
                    to={`/doctors/${doctor.id}`}
                    className={`flex-1 text-center py-2.5 rounded-xl font-semibold text-sm transition ${
                      doctor.available
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-gray-200 text-gray-400 pointer-events-none"
                    }`}
                  >
                    Book Now
                  </Link>

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* =====================================================
              EMPTY STATE
          ===================================================== */

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">

            <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-4xl">
              🔍
            </div>

            <h3 className="text-xl font-bold text-gray-900 mt-6">
              No doctors found
            </h3>

            <p className="text-gray-500 mt-2 max-w-md mx-auto">
              Try changing your search or selecting a different
              specialization.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSpecialization("All");
              }}
              className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Show All Doctors
            </button>

          </div>

        )}

      </main>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="pb-16">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>

              <h2 className="text-2xl font-bold text-gray-900">
                Need help choosing a doctor?
              </h2>

              <p className="text-gray-500 mt-2">
                Explore our specialists and find the right
                healthcare professional for you.
              </p>

            </div>

            <Link
              to="/register"
              className="shrink-0 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-center"
            >
              Create Account
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Doctors;