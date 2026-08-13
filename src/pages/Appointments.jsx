import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getUserAppointments,
  cancelAppointment,
  deleteAppointment,
} from "../utils/storage";

function Appointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("All");

  const getSavedUser = () => {
    try {
      return (
        JSON.parse(localStorage.getItem("user")) || null
      );
    } catch {
      return null;
    }
  };

  const loadAppointments = () => {
    const savedUser = getSavedUser();

    if (!savedUser?.email) {
      setAppointments([]);
      return;
    }

    const userAppointments = getUserAppointments(
      savedUser.email
    );

    setAppointments(userAppointments);
  };

  useEffect(() => {
    loadAppointments();

    const handleAppointmentUpdate = () => {
      loadAppointments();
    };

    window.addEventListener(
      "appointmentsUpdated",
      handleAppointmentUpdate
    );

    return () => {
      window.removeEventListener(
        "appointmentsUpdated",
        handleAppointmentUpdate
      );
    };
  }, []);

  const handleCancel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    cancelAppointment(id);

    loadAppointments();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmed) return;

    deleteAppointment(id);

    loadAppointments();
  };

  const filteredAppointments =
    filter === "All"
      ? appointments
      : appointments.filter(
          (appointment) =>
            appointment.status === filter
        );

  const getInitials = (name) => {
    if (!name) return "DR";

    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  const upcomingCount = appointments.filter(
    (appointment) =>
      appointment.status === "Upcoming"
  ).length;

  const completedCount = appointments.filter(
    (appointment) =>
      appointment.status === "Completed"
  ).length;

  const cancelledCount = appointments.filter(
    (appointment) =>
      appointment.status === "Cancelled"
  ).length;

  const getStatusStyle = (status) => {
    if (status === "Cancelled") {
      return "bg-red-50 text-red-700 border-red-100";
    }

    if (status === "Completed") {
      return "bg-purple-50 text-purple-700 border-purple-100";
    }

    return "bg-green-50 text-green-700 border-green-100";
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 text-white">

        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-14">

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">

            <div>

              <p className="text-blue-100 text-sm font-semibold">
                MEDICARE
              </p>

              <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
                My Appointments
              </h1>

              <p className="text-blue-100 mt-3 max-w-2xl leading-relaxed">
                View, manage, and keep track of your
                healthcare appointments in one place.
              </p>

            </div>

            <button
              onClick={() => navigate("/doctors")}
              className="self-start lg:self-auto bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition shadow-lg"
            >
              + Book Appointment
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">


        {/* ===================================================
            STATISTICS
        ==================================================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          {/* Total */}

          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Total
                </p>

                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {appointments.length}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
                📅
              </div>

            </div>

          </div>


          {/* Upcoming */}

          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Upcoming
                </p>

                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {upcomingCount}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl">
                ✓
              </div>

            </div>

          </div>


          {/* Completed */}

          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Completed
                </p>

                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {completedCount}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
                ★
              </div>

            </div>

          </div>


          {/* Cancelled */}

          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Cancelled
                </p>

                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {cancelledCount}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-xl">
                ×
              </div>

            </div>

          </div>

        </div>


        {/* ===================================================
            FILTER BAR
        ==================================================== */}

        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 mb-7">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div>

              <h2 className="font-bold text-gray-900">
                Appointment History
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {filteredAppointments.length} appointment
                {filteredAppointments.length !== 1
                  ? "s"
                  : ""}{" "}
                shown
              </p>

            </div>


            <div className="flex flex-wrap gap-2">

              {[
                "All",
                "Upcoming",
                "Completed",
                "Cancelled",
              ].map((item) => (

                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    filter === item
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

        </div>


        {/* ===================================================
            EMPTY STATE
        ==================================================== */}

        {filteredAppointments.length === 0 ? (

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 sm:p-16 text-center">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-50 flex items-center justify-center text-4xl">
              📅
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-6">
              No appointments found
            </h2>

            <p className="text-gray-500 mt-2 max-w-md mx-auto leading-relaxed">
              You don't have any{" "}
              {filter !== "All"
                ? filter.toLowerCase()
                : ""}{" "}
              appointments yet.
            </p>

            <button
              onClick={() => navigate("/doctors")}
              className="mt-7 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Find a Doctor
            </button>

          </div>

        ) : (

          /* =================================================
             APPOINTMENT LIST
          ================================================== */

          <div className="space-y-5">

            {filteredAppointments.map(
              (appointment) => (

                <article
                  key={appointment.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden"
                >

                  <div className="p-6">

                    <div className="flex flex-col xl:flex-row xl:items-center gap-6">


                      {/* Doctor */}

                      <div className="flex items-center gap-4 flex-1 min-w-0">

                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm">
                          {getInitials(
                            appointment.doctorName
                          )}
                        </div>

                        <div className="min-w-0">

                          <h3 className="text-lg font-bold text-gray-900 truncate">
                            {appointment.doctorName ||
                              "Doctor"}
                          </h3>

                          <p className="text-blue-600 text-sm font-medium mt-1">
                            {appointment.doctorSpecialization ||
                              "Medical Specialist"}
                          </p>

                          {appointment.location && (
                            <p className="text-gray-500 text-sm mt-2 truncate">
                              📍 {appointment.location}
                            </p>
                          )}

                        </div>

                      </div>


                      {/* Date */}

                      <div className="xl:min-w-[145px]">

                        <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide">
                          Date
                        </p>

                        <p className="font-semibold text-gray-800 mt-2">
                          📅 {appointment.date || "N/A"}
                        </p>

                      </div>


                      {/* Time */}

                      <div className="xl:min-w-[125px]">

                        <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide">
                          Time
                        </p>

                        <p className="font-semibold text-gray-800 mt-2">
                          🕐 {appointment.time || "N/A"}
                        </p>

                      </div>


                      {/* Status */}

                      <div className="xl:min-w-[120px]">

                        <span
                          className={`inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                            appointment.status
                          )}`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current mr-2"></span>

                          {appointment.status}
                        </span>

                      </div>

                    </div>


                    {/* Actions */}

                    <div className="border-t border-gray-100 mt-6 pt-5 flex flex-col sm:flex-row gap-3">

                      <button
                        onClick={() =>
                          navigate(
                            `/appointments/${appointment.id}`
                          )
                        }
                        className="flex-1 border border-gray-200 bg-white text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition"
                      >
                        View Details
                      </button>


                      {appointment.status ===
                        "Upcoming" && (

                        <button
                          onClick={() =>
                            handleCancel(
                              appointment.id
                            )
                          }
                          className="flex-1 border border-red-200 text-red-600 py-2.5 rounded-xl font-semibold hover:bg-red-50 transition"
                        >
                          Cancel Appointment
                        </button>

                      )}


                      {appointment.status ===
                        "Cancelled" && (

                        <button
                          onClick={() =>
                            handleDelete(
                              appointment.id
                            )
                          }
                          className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition"
                        >
                          Delete
                        </button>

                      )}

                    </div>

                  </div>

                </article>

              )
            )}

          </div>

        )}

      </main>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="pb-14">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>

              <p className="text-blue-600 text-sm font-semibold">
                NEED A CONSULTATION?
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                Book your next appointment
              </h2>

              <p className="text-gray-500 mt-2">
                Find a specialist and schedule a convenient
                appointment.
              </p>

            </div>

            <button
              onClick={() => navigate("/doctors")}
              className="shrink-0 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Find a Doctor
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Appointments;