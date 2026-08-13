import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getAppointmentById,
  cancelAppointment,
  deleteAppointment,
} from "../utils/storage";

function AppointmentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [appointment, setAppointment] = useState(null);

  useEffect(() => {
    const foundAppointment = getAppointmentById(id);
    setAppointment(foundAppointment);
  }, [id]);

  const handleCancel = () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    cancelAppointment(id);

    const updatedAppointment = getAppointmentById(id);
    setAppointment(updatedAppointment);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmed) return;

    deleteAppointment(id);

    navigate("/appointments");
  };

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

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center max-w-md w-full">

          <div className="text-5xl mb-5">
            📅
          </div>

          <h2 className="text-2xl font-bold text-gray-900">
            Appointment Not Found
          </h2>

          <p className="text-gray-500 mt-2">
            The appointment you are looking for does not exist
            or has been deleted.
          </p>

          <button
            onClick={() => navigate("/appointments")}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Back to Appointments
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-10">

          <button
            onClick={() => navigate("/appointments")}
            className="text-blue-600 font-semibold text-sm hover:text-blue-700 mb-5"
          >
            ← Back to Appointments
          </button>

          <h1 className="text-3xl font-bold text-gray-900">
            Appointment Details
          </h1>

          <p className="text-gray-500 mt-2">
            View information about your healthcare appointment.
          </p>

        </div>
      </section>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Doctor Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 h-fit">

            <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold mx-auto">
              {getInitials(appointment.doctorName)}
            </div>

            <div className="text-center mt-5">

              <h2 className="text-xl font-bold text-gray-900">
                {appointment.doctorName || "Doctor"}
              </h2>

              <p className="text-blue-600 font-medium mt-1">
                {appointment.doctorSpecialization ||
                  "Medical Specialist"}
              </p>

              {appointment.location && (
                <p className="text-gray-500 text-sm mt-3">
                  📍 {appointment.location}
                </p>
              )}

            </div>

          </div>

          {/* Appointment Information */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

            <div className="flex items-center justify-between mb-8">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Appointment Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Details of your scheduled visit.
                </p>
              </div>

              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                  appointment.status === "Cancelled"
                    ? "bg-red-100 text-red-700"
                    : appointment.status === "Completed"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {appointment.status}
              </span>

            </div>

            {/* Information Grid */}
            <div className="grid sm:grid-cols-2 gap-5">

              {/* Date */}
              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Appointment Date
                </p>

                <p className="text-lg font-bold text-gray-900 mt-2">
                  📅 {appointment.date || "N/A"}
                </p>

              </div>

              {/* Time */}
              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Appointment Time
                </p>

                <p className="text-lg font-bold text-gray-900 mt-2">
                  🕐 {appointment.time || "N/A"}
                </p>

              </div>

              {/* Patient */}
              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Patient
                </p>

                <p className="text-lg font-bold text-gray-900 mt-2">
                  {appointment.patientName || "Patient"}
                </p>

              </div>

              {/* Email */}
              <div className="bg-gray-50 rounded-xl p-5">

                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Patient Email
                </p>

                <p className="text-sm font-semibold text-gray-900 mt-2 break-all">
                  {appointment.patientEmail || "N/A"}
                </p>

              </div>

            </div>

            {/* Reason */}
            <div className="mt-6">

              <p className="text-sm font-semibold text-gray-700">
                Reason for Visit
              </p>

              <div className="bg-gray-50 rounded-xl p-5 mt-2">

                <p className="text-gray-700">
                  {appointment.reason ||
                    "No reason provided."}
                </p>

              </div>

            </div>

            {/* Actions */}
            <div className="border-t border-gray-100 mt-8 pt-6">

              <div className="flex flex-col sm:flex-row gap-3">

                <button
                  onClick={() => navigate("/appointments")}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
                >
                  Back
                </button>

                {appointment.status === "Upcoming" && (
                  <button
                    onClick={handleCancel}
                    className="flex-1 border border-red-200 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition"
                  >
                    Cancel Appointment
                  </button>
                )}

                {appointment.status === "Cancelled" && (
                  <button
                    onClick={handleDelete}
                    className="flex-1 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition"
                  >
                    Delete Appointment
                  </button>
                )}

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AppointmentDetails;