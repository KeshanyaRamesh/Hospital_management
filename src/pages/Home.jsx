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
    const searchValue = search.toLowerCase().trim();

    const matchesSearch =
      doctor.name.toLowerCase().includes(searchValue) ||
      doctor.specialization.toLowerCase().includes(searchValue);

    const matchesSpecialization =
      specialization === "All" ||
      doctor.specialization === specialization;

    return matchesSearch && matchesSpecialization;
  });

  const clearFilters = () => {
    setSearch("");
    setSpecialization("All");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white">

        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-white/5" />

        <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-20 lg:py-24">

          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
              <span className="text-lg">👨‍⚕️</span>
              Trusted Healthcare Professionals
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Find the right doctor
              <span className="block text-cyan-100">
                for your healthcare needs.
              </span>
            </h1>

            <p className="mt-6 text-blue-100 text-base sm:text-lg leading-relaxed max-w-2xl">
              Connect with experienced healthcare professionals,
              explore their specialties, and book your appointment
              with confidence.
            </p>

            {/* Small stats */}
            <div className="flex flex-wrap gap-8 mt-9">

              <div>
                <p className="text-2xl font-bold">
                  6+
                </p>
                <p className="text-sm text-blue-100">
                  Specialists
                </p>
              </div>

              <div className="w-px bg-white/20" />

              <div>
                <p className="text-2xl font-bold">
                  4.8/5
                </p>
                <p className="text-sm text-blue-100">
                  Average Rating
                </p>
              </div>

              <div className="w-px bg-white/20" />

              <div>
                <p className="text-2xl font-bold">
                  24/7
                </p>
                <p className="text-sm text-blue-100">
                  Easy Booking
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH PANEL
      ===================================================== */}

      <section className="relative -mt-8">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 sm:p-6">

            <div className="grid lg:grid-cols-[1fr_280px] gap-4">

              {/* Search */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Search doctors
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                    🔍
                  </span>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    placeholder="Search by doctor name or specialization..."
                    className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 text-gray-800 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />

                </div>

              </div>

              {/* Specialization */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Specialization
                </label>

                <select
                  value={specialization}
                  onChange={(e) =>
                    setSpecialization(e.target.value)
                  }
                  className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >

                  {specializations.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item === "All"
                        ? "All Specializations"
                        : item}
                    </option>
                  ))}

                </select>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DOCTORS SECTION
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-14">

        {/* Section heading */}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">

          <div>

            <p className="text-blue-600 font-bold text-xs tracking-widest uppercase">
              Our Specialists
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              Meet our doctors
            </h2>

            <p className="text-gray-500 mt-2">
              Choose from our experienced healthcare professionals.
            </p>

          </div>

          <div className="flex items-center gap-3">

            <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              {filteredDoctors.length}{" "}
              {filteredDoctors.length === 1
                ? "Doctor"
                : "Doctors"}
            </span>

            {(search || specialization !== "All") && (
              <button
                onClick={clearFilters}
                className="text-sm font-semibold text-gray-500 hover:text-blue-600 transition"
              >
                Clear filters
              </button>
            )}

          </div>

        </div>


        {/* =====================================================
            DOCTOR GRID
        ===================================================== */}

        {filteredDoctors.length > 0 ? (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredDoctors.map((doctor) => (

              <article
                key={doctor.id}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >

                {/* Card content */}

                <div className="p-6">

                  {/* Doctor header */}

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-center gap-4">

                      <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center text-lg font-bold shadow-md">
                        {doctor.initials}
                      </div>

                      <div className="min-w-0">

                        <h3 className="font-bold text-gray-900 text-lg truncate">
                          {doctor.name}
                        </h3>

                        <p className="text-blue-600 font-semibold text-sm mt-1">
                          {doctor.specialization}
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* Availability */}

                  <div className="mt-5">

                    {doctor.available ? (

                      <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold">

                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />

                        Available today

                      </span>

                    ) : (

                      <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-500 px-3 py-1.5 rounded-full text-xs font-bold">

                        <span className="w-2 h-2 rounded-full bg-gray-400" />

                        Currently unavailable

                      </span>

                    )}

                  </div>


                  {/* Doctor stats */}

                  <div className="grid grid-cols-3 gap-2 mt-6">

                    <div className="bg-gray-50 rounded-xl p-3 text-center">

                      <p className="text-sm font-bold text-gray-900">
                        {doctor.experience}
                      </p>

                      <p className="text-[11px] text-gray-500 mt-1">
                        Experience
                      </p>

                    </div>

                    <div className="bg-gray-50 rounded-xl p-3 text-center">

                      <p className="text-sm font-bold text-gray-900">
                        {doctor.patients}
                      </p>

                      <p className="text-[11px] text-gray-500 mt-1">
                        Patients
                      </p>

                    </div>

                    <div className="bg-gray-50 rounded-xl p-3 text-center">

                      <p className="text-sm font-bold text-gray-900">
                        ⭐ {doctor.rating}
                      </p>

                      <p className="text-[11px] text-gray-500 mt-1">
                        Rating
                      </p>

                    </div>

                  </div>


                  {/* Location */}

                  <div className="border-t border-gray-100 mt-6 pt-5">

                    <div className="flex items-center gap-2 text-sm text-gray-500">

                      <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        📍
                      </span>

                      <span>
                        {doctor.location}
                      </span>

                    </div>

                  </div>

                </div>


                {/* Card actions */}

                <div className="border-t border-gray-100 bg-gray-50/70 p-4 flex gap-3">

                  <Link
                    to={`/doctors/${doctor.id}`}
                    className="flex-1 text-center bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:border-blue-200 hover:text-blue-600 transition"
                  >
                    View Profile
                  </Link>

                  <Link
                    to={`/doctors/${doctor.id}`}
                    className={`flex-1 text-center py-2.5 rounded-xl font-semibold text-sm transition ${
                      doctor.available
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                        : "bg-gray-200 text-gray-400 pointer-events-none"
                    }`}
                  >
                    Book Now
                  </Link>

                </div>

              </article>

            ))}

          </div>

        ) : (

          /* =================================================
             EMPTY STATE
          ================================================= */

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 sm:p-16 text-center">

            <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-4xl">
              🔍
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-6">
              No doctors found
            </h3>

            <p className="text-gray-500 mt-2 max-w-md mx-auto leading-relaxed">
              We couldn't find any doctors matching your
              search. Try another name or specialization.
            </p>

            <button
              onClick={clearFilters}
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

          <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 to-cyan-600 rounded-3xl p-8 sm:p-10 lg:p-12 text-white">

            <div className="absolute -right-16 -top-20 w-56 h-56 rounded-full bg-white/10" />

            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-7">

              <div className="max-w-2xl">

                <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider">
                  Start your healthcare journey
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                  Ready to book your appointment?
                </h2>

                <p className="text-blue-100 mt-3 leading-relaxed">
                  Create your MediCare account and manage
                  your healthcare appointments in one place.
                </p>

              </div>

              <Link
                to="/register"
                className="shrink-0 bg-white text-blue-700 px-7 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition text-center shadow-lg"
              >
                Create Account
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Doctors;