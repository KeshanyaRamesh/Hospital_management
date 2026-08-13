import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getUserAppointments,
} from "../utils/storage";

function Dashboard() {
  const navigate = useNavigate();

  const [appointments, setAppointments] =
    useState([]);

  const savedUser =
    JSON.parse(localStorage.getItem("user")) || null;

  useEffect(() => {
    const loadAppointments = () => {
      if (!savedUser?.email) {
        setAppointments([]);
        return;
      }

      const userAppointments =
        getUserAppointments(savedUser.email);

      setAppointments(userAppointments);
    };

    loadAppointments();

    window.addEventListener(
      "appointmentsUpdated",
      loadAppointments
    );

    return () => {
      window.removeEventListener(
        "appointmentsUpdated",
        loadAppointments
      );
    };
  }, [savedUser?.email]);

  const upcomingAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status === "Upcoming"
    );

  const cancelledAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status === "Cancelled"
    );

  const completedAppointments =
    appointments.filter(
      (appointment) =>
        appointment.status === "Completed"
    );

  const nextAppointment =
    upcomingAppointments.length > 0
      ? upcomingAppointments[0]
      : null;

  const recentAppointments =
    [...appointments]
      .reverse()
      .slice(0, 5);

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

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="bg-white border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-6 py-10">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>

              <p className="text-blue-600 font-semibold">
                Patient Dashboard
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-1">
                Welcome back,{" "}
                {savedUser?.name || "User"} 👋
              </h1>

              <p className="text-gray-500 mt-2">
                Manage your healthcare appointments and profile.
              </p>

            </div>

            <button
              onClick={() => navigate("/doctors")}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              + Book Appointment
            </button>

          </div>

        </div>
      </section>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          {/* Total */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Appointments
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {appointments.length}
                </p>

              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
                📅
              </div>

            </div>

          </div>

          {/* Upcoming */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Upcoming
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {upcomingAppointments.length}
                </p>

              </div>

              <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center text-xl">
                ✓
              </div>

            </div>

          </div>

          {/* Completed */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Completed
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {completedAppointments.length}
                </p>

              </div>

              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-xl">
                ✓
              </div>

            </div>

          </div>

          {/* Cancelled */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Cancelled
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {cancelledAppointments.length}
                </p>

              </div>

              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center text-xl">
                ×
              </div>

            </div>

          </div>

        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Next Appointment */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">

              <div className="flex items-center justify-between mb-6">

                <div>

                  <h2 className="text-xl font-bold text-gray-900">
                    Next Appointment
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Your upcoming healthcare visit
                  </p>

                </div>

                <button
                  onClick={() =>
                    navigate("/appointments")
                  }
                  className="text-blue-600 font-semibold text-sm hover:text-blue-700"
                >
                  View All
                </button>

              </div>

              {nextAppointment ? (

                <div className="border border-blue-100 bg-blue-50/50 rounded-2xl p-6">

                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                    <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
                      {getInitials(
                        nextAppointment.doctorName
                      )}
                    </div>

                    <div className="flex-1">

                      <h3 className="text-lg font-bold text-gray-900">
                        {nextAppointment.doctorName}
                      </h3>

                      <p className="text-blue-600 font-medium">
                        {nextAppointment.doctorSpecialization}
                      </p>

                      <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">

                        <span>
                          📅 {nextAppointment.date}
                        </span>

                        <span>
                          🕐 {nextAppointment.time}
                        </span>

                      </div>

                    </div>

                    <span className="self-start sm:self-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      Upcoming
                    </span>

                  </div>

                  {nextAppointment.reason && (
                    <div className="border-t border-blue-100 mt-5 pt-5">

                      <p className="text-sm text-gray-500">
                        Reason for visit
                      </p>

                      <p className="text-gray-700 mt-1">
                        {nextAppointment.reason}
                      </p>

                    </div>
                  )}

                </div>

              ) : (

                <div className="border border-dashed border-gray-300 rounded-2xl p-10 text-center">

                  <div className="text-4xl mb-4">
                    📅
                  </div>

                  <h3 className="font-bold text-gray-900">
                    No upcoming appointments
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Book an appointment with one of our doctors.
                  </p>

                  <button
                    onClick={() =>
                      navigate("/doctors")
                    }
                    className="mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700"
                  >
                    Find a Doctor
                  </button>

                </div>
              )}

            </div>

          </div>

          {/* Quick Actions */}
          <div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">

              <h2 className="text-xl font-bold text-gray-900">
                Quick Actions
              </h2>

              <p className="text-sm text-gray-500 mt-1 mb-6">
                Access frequently used features
              </p>

              <div className="space-y-3">

                <button
                  onClick={() =>
                    navigate("/doctors")
                  }
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition text-left"
                >

                  <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                    +
                  </div>

                  <div>

                    <p className="font-semibold text-gray-900">
                      Find a Doctor
                    </p>

                    <p className="text-xs text-gray-500">
                      Browse specialists
                    </p>

                  </div>

                </button>

                <button
                  onClick={() =>
                    navigate("/appointments")
                  }
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-green-50 hover:bg-green-100 transition text-left"
                >

                  <div className="w-10 h-10 rounded-lg bg-green-600 text-white flex items-center justify-center">
                    📅
                  </div>

                  <div>

                    <p className="font-semibold text-gray-900">
                      My Appointments
                    </p>

                    <p className="text-xs text-gray-500">
                      View your bookings
                    </p>

                  </div>

                </button>

                <button
                  onClick={() =>
                    navigate("/profile")
                  }
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition text-left"
                >

                  <div className="w-10 h-10 rounded-lg bg-purple-600 text-white flex items-center justify-center">
                    👤
                  </div>

                  <div>

                    <p className="font-semibold text-gray-900">
                      My Profile
                    </p>

                    <p className="text-xs text-gray-500">
                      Manage your information
                    </p>

                  </div>

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Recent Appointments */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 mt-8">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-xl font-bold text-gray-900">
                Recent Appointments
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Your latest appointment activity
              </p>

            </div>

            <button
              onClick={() =>
                navigate("/appointments")
              }
              className="text-blue-600 font-semibold text-sm hover:text-blue-700"
            >
              View All
            </button>

          </div>

          {recentAppointments.length === 0 ? (

            <div className="py-10 text-center">

              <p className="text-gray-500">
                No appointment history available.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b border-gray-100">

                    <th className="text-left py-4 text-sm font-semibold text-gray-500">
                      Doctor
                    </th>

                    <th className="text-left py-4 text-sm font-semibold text-gray-500">
                      Date
                    </th>

                    <th className="text-left py-4 text-sm font-semibold text-gray-500">
                      Time
                    </th>

                    <th className="text-left py-4 text-sm font-semibold text-gray-500">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {recentAppointments.map(
                    (appointment) => (

                      <tr
                        key={appointment.id}
                        className="border-b border-gray-50 last:border-0"
                      >

                        <td className="py-4">

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">
                              {getInitials(
                                appointment.doctorName
                              )}
                            </div>

                            <div>

                              <p className="font-semibold text-gray-900">
                                {appointment.doctorName}
                              </p>

                              <p className="text-xs text-gray-500">
                                {
                                  appointment.doctorSpecialization
                                }
                              </p>

                            </div>

                          </div>

                        </td>

                        <td className="py-4 text-sm text-gray-600">
                          {appointment.date}
                        </td>

                        <td className="py-4 text-sm text-gray-600">
                          {appointment.time}
                        </td>

                        <td className="py-4">

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              appointment.status ===
                              "Cancelled"
                                ? "bg-red-100 text-red-700"
                                : appointment.status ===
                                  "Completed"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {appointment.status}
                          </span>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;