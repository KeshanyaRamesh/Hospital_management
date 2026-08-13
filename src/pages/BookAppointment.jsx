import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { addAppointment } from "../utils/storage";

function BookAppointment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const doctorId = Number(searchParams.get("doctor"));

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Wilson",
      specialization: "Cardiologist",
      location: "MediCare Medical Center",
      initials: "SW",
      fee: "Rs. 4,000",
    },
    {
      id: 2,
      name: "Dr. Michael Brown",
      specialization: "Neurologist",
      location: "MediCare Medical Center",
      initials: "MB",
      fee: "Rs. 4,500",
    },
    {
      id: 3,
      name: "Dr. Emily Johnson",
      specialization: "Dermatologist",
      location: "MediCare Medical Center",
      initials: "EJ",
      fee: "Rs. 3,500",
    },
    {
      id: 4,
      name: "Dr. David Miller",
      specialization: "Pediatrician",
      location: "MediCare Medical Center",
      initials: "DM",
      fee: "Rs. 4,000",
    },
    {
      id: 5,
      name: "Dr. Olivia Davis",
      specialization: "Gynecologist",
      location: "MediCare Medical Center",
      initials: "OD",
      fee: "Rs. 4,500",
    },
    {
      id: 6,
      name: "Dr. James Anderson",
      specialization: "Orthopedic",
      location: "MediCare Medical Center",
      initials: "JA",
      fee: "Rs. 5,000",
    },
  ];

  const selectedDoctor =
    doctors.find((doctor) => doctor.id === doctorId) ||
    doctors[0];

  const getSavedUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch (error) {
      return null;
    }
  };

  const savedUser = getSavedUser();

  const [formData, setFormData] = useState({
    doctorId: selectedDoctor.id,
    date: "",
    time: "",
    reason: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setFormData((previous) => ({
      ...previous,
      doctorId: selectedDoctor.id,
    }));
  }, [selectedDoctor.id]);

  /* =====================================================
     HANDLE INPUT CHANGE
  ===================================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  /* =====================================================
     HANDLE BOOKING
  ===================================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentUser = getSavedUser();

    if (!currentUser?.email || currentUser?.isLoggedIn !== true) {
      setError("Please log in before booking an appointment.");
      return;
    }

    if (!formData.date || !formData.time) {
      setError("Please select an appointment date and time.");
      return;
    }

    const appointment = {
      id: Date.now(),

      userEmail: currentUser.email,

      doctorId: selectedDoctor.id,

      doctorName: selectedDoctor.name,

      doctorSpecialization:
        selectedDoctor.specialization,

      location: selectedDoctor.location,

      date: formData.date,

      time: formData.time,

      reason: formData.reason,

      status: "Upcoming",

      consultationFee: selectedDoctor.fee,

      createdAt: new Date().toISOString(),
    };

    addAppointment(appointment);

    // Show success screen
    setSuccess(true);
  };

  /* =====================================================
     SUCCESS SCREEN
  ===================================================== */

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-100 shadow-xl p-10 text-center">

          {/* Success Icon */}

          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center text-4xl">
            ✓
          </div>

          <p className="text-green-600 font-semibold text-sm mt-7">
            APPOINTMENT CONFIRMED
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Booking Successful
          </h1>

          <p className="text-gray-500 mt-3 leading-relaxed">
            Your appointment with{" "}
            <span className="font-semibold text-gray-800">
              {selectedDoctor.name}
            </span>{" "}
            has been successfully booked.
          </p>


          {/* Appointment Summary */}

          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 mt-7 text-left">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center font-bold">
                {selectedDoctor.initials}
              </div>

              <div>

                <p className="font-bold text-gray-900">
                  {selectedDoctor.name}
                </p>

                <p className="text-sm text-blue-600">
                  {selectedDoctor.specialization}
                </p>

              </div>

            </div>


            <div className="border-t border-gray-200 mt-5 pt-5 space-y-3">

              <div className="flex justify-between text-sm">

                <span className="text-gray-500">
                  Date
                </span>

                <span className="font-semibold text-gray-800">
                  {formData.date}
                </span>

              </div>


              <div className="flex justify-between text-sm">

                <span className="text-gray-500">
                  Time
                </span>

                <span className="font-semibold text-gray-800">
                  {formData.time}
                </span>

              </div>


              <div className="flex justify-between text-sm">

                <span className="text-gray-500">
                  Consultation
                </span>

                <span className="font-semibold text-gray-800">
                  {selectedDoctor.fee}
                </span>

              </div>

            </div>

          </div>


          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-3 mt-7">

            <button
              type="button"
              onClick={() => navigate("/appointments")}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              View Appointments
            </button>

            <button
              type="button"
              onClick={() => navigate("/doctors")}
              className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
            >
              Find Another Doctor
            </button>

          </div>

        </div>

      </div>
    );
  }

  /* =====================================================
     BOOKING PAGE
  ===================================================== */

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}

      <section className="bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 text-white">

        <div className="max-w-6xl mx-auto px-6 py-12">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-blue-100 hover:text-white font-medium transition"
          >
            ← Back
          </button>

          <div className="mt-7">

            <p className="text-blue-100 text-sm font-semibold">
              MEDICARE APPOINTMENTS
            </p>

            <h1 className="text-4xl font-bold mt-2">
              Book an Appointment
            </h1>

            <p className="text-blue-100 mt-3 max-w-2xl">
              Choose a convenient date and time for your
              consultation with our healthcare specialists.
            </p>

          </div>

        </div>

      </section>


      {/* MAIN */}

      <main className="max-w-6xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8">

          {/* DOCTOR SUMMARY */}

          <div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">

              <p className="text-blue-600 text-sm font-semibold">
                SELECTED DOCTOR
              </p>

              <div className="flex items-center gap-5 mt-5">

                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center text-xl font-bold shadow-md">
                  {selectedDoctor.initials}
                </div>

                <div>

                  <h2 className="text-xl font-bold text-gray-900">
                    {selectedDoctor.name}
                  </h2>

                  <p className="text-blue-600 font-medium mt-1">
                    {selectedDoctor.specialization}
                  </p>

                </div>

              </div>


              <div className="border-t border-gray-100 mt-7 pt-6 space-y-5">

                <div className="flex gap-3">

                  <span className="text-xl">
                    📍
                  </span>

                  <div>

                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      Location
                    </p>

                    <p className="text-sm text-gray-700 font-medium mt-1">
                      {selectedDoctor.location}
                    </p>

                  </div>

                </div>


                <div className="flex gap-3">

                  <span className="text-xl">
                    💳
                  </span>

                  <div>

                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      Consultation Fee
                    </p>

                    <p className="text-sm text-gray-700 font-semibold mt-1">
                      {selectedDoctor.fee}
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

                    <p className="text-sm text-gray-700 font-medium mt-1">
                      Monday - Friday
                    </p>

                    <p className="text-sm text-gray-500">
                      9:00 AM - 5:00 PM
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* TIPS */}

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mt-6">

              <h3 className="font-bold text-gray-900">
                Before your appointment
              </h3>

              <ul className="mt-4 space-y-3">

                <li className="flex gap-3 text-sm text-gray-600">
                  <span className="text-blue-600">
                    ✓
                  </span>

                  Arrive 10 minutes before your appointment.
                </li>

                <li className="flex gap-3 text-sm text-gray-600">
                  <span className="text-blue-600">
                    ✓
                  </span>

                  Bring any relevant medical records.
                </li>

                <li className="flex gap-3 text-sm text-gray-600">
                  <span className="text-blue-600">
                    ✓
                  </span>

                  Keep your contact information updated.
                </li>

              </ul>

            </div>

          </div>


          {/* BOOKING FORM */}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 sm:p-8">

            <div>

              <h2 className="text-2xl font-bold text-gray-900">
                Appointment Details
              </h2>

              <p className="text-gray-500 mt-1">
                Select your preferred date and time.
              </p>

            </div>


            {/* ERROR */}

            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 text-sm">
                ⚠️ {error}
              </div>
            )}


            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-6"
            >

              {/* DATE */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Appointment Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />

              </div>


              {/* TIME */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preferred Time
                </label>

                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                >

                  <option value="">
                    Select a time
                  </option>

                  <option value="09:00 AM">
                    09:00 AM
                  </option>

                  <option value="10:00 AM">
                    10:00 AM
                  </option>

                  <option value="11:00 AM">
                    11:00 AM
                  </option>

                  <option value="01:00 PM">
                    01:00 PM
                  </option>

                  <option value="02:00 PM">
                    02:00 PM
                  </option>

                  <option value="03:00 PM">
                    03:00 PM
                  </option>

                  <option value="04:00 PM">
                    04:00 PM
                  </option>

                </select>

              </div>


              {/* REASON */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">

                  Reason for Visit

                  <span className="text-gray-400 font-normal">
                    {" "}
                    (Optional)
                  </span>

                </label>

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Briefly describe the reason for your visit..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-gray-700 outline-none resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />

              </div>


              {/* SUMMARY */}

              <div className="bg-gray-50 border border-gray-100 rounded-xl p-5">

                <div className="flex justify-between items-center">

                  <span className="text-gray-500 text-sm">
                    Consultation Fee
                  </span>

                  <span className="text-lg font-bold text-gray-900">
                    {selectedDoctor.fee}
                  </span>

                </div>


                <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">

                  <span className="font-semibold text-gray-700">
                    Total
                  </span>

                  <span className="text-xl font-bold text-blue-600">
                    {selectedDoctor.fee}
                  </span>

                </div>

              </div>


              {/* SUBMIT */}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md"
              >
                Confirm Appointment
              </button>

              <p className="text-xs text-gray-400 text-center">
                By confirming, you agree to the MediCare
                appointment terms and conditions.
              </p>

            </form>

          </div>

        </div>

      </main>

    </div>
  );
}

export default BookAppointment;