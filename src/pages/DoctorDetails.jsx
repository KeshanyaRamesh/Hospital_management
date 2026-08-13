import { Link, useNavigate, useParams } from "react-router-dom";

function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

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
    education: "MBBS, MD - Cardiology",
    about:
      "Dr. Sarah Wilson is an experienced cardiologist specializing in heart health, preventive cardiology, and cardiovascular care. She is committed to providing personalized treatment and helping patients maintain a healthy lifestyle.",
    languages: "English, Tamil, Sinhala",
    consultation: "Rs. 4,000",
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
    education: "MBBS, MD - Neurology",
    about:
      "Dr. Michael Brown provides comprehensive neurological care with a focus on diagnosis, treatment, and long-term management of neurological conditions.",
    languages: "English, Sinhala",
    consultation: "Rs. 4,500",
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
    education: "MBBS, MD - Dermatology",
    about:
      "Dr. Emily Johnson specializes in skin, hair, and nail conditions and provides personalized dermatological treatment for patients of all ages.",
    languages: "English, Tamil",
    consultation: "Rs. 3,500",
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
    education: "MBBS, MD - Pediatrics",
    about:
      "Dr. David Miller has extensive experience in pediatric healthcare and focuses on providing compassionate medical care for children and families.",
    languages: "English, Sinhala",
    consultation: "Rs. 4,000",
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
    education: "MBBS, MD - Gynecology",
    about:
      "Dr. Olivia Davis provides professional women's healthcare services with a focus on preventive care, reproductive health, and personalized treatment.",
    languages: "English, Tamil, Sinhala",
    consultation: "Rs. 4,500",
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
    education: "MBBS, MS - Orthopedics",
    about:
      "Dr. James Anderson specializes in orthopedic care, joint health, sports injuries, and musculoskeletal conditions.",
    languages: "English",
    consultation: "Rs. 5,000",
  },
];

  const doctor = doctors.find(
    (item) => item.id === Number(id)
  );

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 text-center max-w-md w-full">
          <div className="text-6xl mb-5">👨‍⚕️</div>

          <h1 className="text-2xl font-bold text-gray-900">
            Doctor Not Found
          </h1>

          <p className="text-gray-500 mt-2">
            The doctor you are looking for could not be found.
          </p>

          <Link
            to="/doctors"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Back to Doctors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 text-blue-100 hover:text-white font-medium transition"
          >
            ← Back to Doctors
          </Link>
        </div>
      </section>

      {/* PROFILE */}
      <main className="max-w-6xl mx-auto px-6 pb-16">

        <div className="relative -mt-8">

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

            <div className="p-7 sm:p-10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

                {/* Doctor Info */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">

                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center text-3xl font-bold shadow-lg shrink-0">
                    {doctor.initials}
                  </div>

                  <div>

                    <div className="flex flex-wrap items-center gap-3">

                      <h1 className="text-3xl font-bold text-gray-900">
                        {doctor.name}
                      </h1>

                      {doctor.available && (
                        <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          Available
                        </span>
                      )}

                    </div>

                    <p className="text-blue-600 font-semibold text-lg mt-2">
                      {doctor.specialization}
                    </p>

                    <p className="text-gray-500 mt-2">
                      {doctor.education}
                    </p>

                    <p className="text-gray-500 mt-2">
                      📍 {doctor.location}
                    </p>

                  </div>

                </div>

                {/* Booking */}
                <div className="w-full lg:w-auto">

                  {doctor.available ? (
                    <button
                      onClick={() =>
                        navigate(
                          `/book-appointment?doctor=${doctor.id}`
                        )
                      }
                      className="w-full lg:w-auto bg-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md"
                    >
                      Book Appointment
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full lg:w-auto bg-gray-200 text-gray-400 px-8 py-3.5 rounded-xl font-semibold cursor-not-allowed"
                    >
                      Currently Unavailable
                    </button>
                  )}

                </div>

              </div>

            </div>

            {/* QUICK STATS */}
            <div className="border-t border-gray-100 bg-gray-50">

              <div className="grid grid-cols-2 md:grid-cols-4">

                <div className="p-6 text-center border-b md:border-b-0 md:border-r border-gray-200">
                  <p className="text-2xl font-bold text-gray-900">
                    {doctor.experience}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Experience
                  </p>
                </div>

                <div className="p-6 text-center border-b md:border-b-0 md:border-r border-gray-200">
                  <p className="text-2xl font-bold text-gray-900">
                    ⭐ {doctor.rating}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Patient Rating
                  </p>
                </div>

                <div className="p-6 text-center border-r border-gray-200">
                  <p className="text-2xl font-bold text-gray-900">
                    {doctor.patients}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Patients
                  </p>
                </div>

                <div className="p-6 text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    {doctor.consultation}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Consultation
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* DETAILS */}
        <div className="grid lg:grid-cols-3 gap-7 mt-8">

          {/* ABOUT */}
          <div className="lg:col-span-2 space-y-7">

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">

              <div className="flex items-center gap-3 mb-5">

                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  👨‍⚕️
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    About Doctor
                  </h2>

                  <p className="text-sm text-gray-500">
                    Professional overview
                  </p>
                </div>

              </div>

              <p className="text-gray-600 leading-7">
                {doctor.about}
              </p>

            </section>

            {/* SERVICES */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">

              <h2 className="text-xl font-bold text-gray-900">
                Areas of Expertise
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Services and specialties
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">

                {[
                  "General Consultation",
                  "Health Assessment",
                  "Preventive Care",
                  "Personalized Treatment",
                ].map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4"
                  >
                    <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                      ✓
                    </span>

                    <span className="font-medium text-gray-700">
                      {service}
                    </span>
                  </div>
                ))}

              </div>

            </section>

          </div>

          {/* SIDEBAR */}
          <div className="space-y-7">

            {/* CLINIC */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">

              <h2 className="text-lg font-bold text-gray-900">
                Clinic Information
              </h2>

              <div className="mt-5 space-y-5">

                <div className="flex gap-3">

                  <span className="text-xl">
                    📍
                  </span>

                  <div>
                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      Location
                    </p>

                    <p className="text-sm font-medium text-gray-700 mt-1">
                      {doctor.location}
                    </p>
                  </div>

                </div>

                <div className="flex gap-3">

                  <span className="text-xl">
                    🕐
                  </span>

                  <div>
                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      Working Hours
                    </p>

                    <p className="text-sm font-medium text-gray-700 mt-1">
                      Monday - Friday
                    </p>

                    <p className="text-sm text-gray-500">
                      9:00 AM - 5:00 PM
                    </p>
                  </div>

                </div>

                <div className="flex gap-3">

                  <span className="text-xl">
                    💬
                  </span>

                  <div>
                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      Languages
                    </p>

                    <p className="text-sm font-medium text-gray-700 mt-1">
                      {doctor.languages}
                    </p>
                  </div>

                </div>

              </div>

            </section>

            {/* CTA */}
            <section className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-7 text-white">

              <h2 className="text-xl font-bold">
                Ready to book?
              </h2>

              <p className="text-blue-100 text-sm mt-2 leading-relaxed">
                Schedule your appointment with{" "}
                {doctor.name} today.
              </p>

              {doctor.available ? (
                <button
                  onClick={() =>
                    navigate(
                      `/book-appointment?doctor=${doctor.id}`
                    )
                  }
                  className="w-full mt-6 bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
                >
                  Book Appointment
                </button>
              ) : (
                <button
                  disabled
                  className="w-full mt-6 bg-white/30 text-white/70 py-3 rounded-xl font-semibold cursor-not-allowed"
                >
                  Not Available
                </button>
              )}

            </section>

          </div>

        </div>

      </main>

    </div>
  );
}

export default DoctorDetails;