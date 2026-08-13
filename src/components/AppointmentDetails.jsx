import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAppointments,
  cancelAppointment,
} from "../utils/storage";

function AppointmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [appointment, setAppointment] =
    useState(null);

  useEffect(() => {
    const appointments = getAppointments();

    const foundAppointment =
      appointments.find(
        (item) =>
          String(item.id) === String(id)
      );

    setAppointment(foundAppointment || null);
  }, [id]);

  const handleCancel = () => {
    if (!appointment) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    const updatedAppointments =
      cancelAppointment(appointment.id);

    const updatedAppointment =
      updatedAppointments.find(
        (item) =>
          String(item.id) ===
          String(appointment.id)
      );

    setAppointment(updatedAppointment);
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

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center max-w-md w-full">

          <div className="text-5xl mb-5">
            📅
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Appointment Not Found
          </h1>

          <p className="text-gray-500 mt-2">
            The appointment you're looking for doesn't exist.
          </p>

          <button
            onClick={() =>
              navigate("/appointments")
            }
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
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

        <div className="max-w-5xl mx-auto px-6 py-8">

          <button
            onClick={() =>
              navigate("/appointments")
            }
            className="text-blue-600 font-semibold text-sm hover:text-blue-700 mb-5"
          >
            ← Back to Appointments
          </button>

          <h1 className="text-3xl font-bold text-gray-900">
            Appointment Details
          </h1>

          <p className="text-gray-500 mt-2">
            Review your appointment information.
          </p>

        </div>

      </section>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Doctor Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 h-fit">

            <div className="flex flex-col items-center text-center">

              <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold">
                {getInitials(
                  appointment.doctorName
                )}
              </div>

              <h2 className="text-xl font-bold text-gray-900 mt-5">
                {appointment.doctorName}
              </h2>

              <p className="text-blue-600 font-medium mt-1">
                {appointment.doctorSpecialization}
              </p>

              {appointment.location && (
                <p className="text-gray-500 text-sm mt-2">
                  📍 {appointment.location}
                </p>
              )}

            </div>

            <div className="border-t border-gray-100 mt-7 pt-6">

              <button
                onClick={() =>
                  navigate(
                    `/doctors/${appointment.doctorId}`
                  )
                }
                className="w-full border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50"
              >
                View Doctor Profile
              </button>

            </div>

          </div>

          {/* Details */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Appointment Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Appointment ID: {appointment.id}
                </p>
              </div>

              <span
                className={`px-4 py-2 rounded-full text-xs font-semibold w-fit ${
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

            </div>

            {/* Date and Time */}
            <div className="grid sm:grid-cols-2 gap-5">

              <div className="bg-blue-50 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Appointment Date
                </p>

                <p className="text-lg font-bold text-gray-900 mt-2">
                  📅 {appointment.date}
                </p>

              </div>

              <div className="bg-blue-50 rounded-xl p-5">

                <p className="text-sm text-gray-500">
                  Appointment Time
                </p>

                <p className="text-lg font-bold text-gray-900 mt-2">
                  🕐 {appointment.time}
                </p>

              </div>

            </div>

            {/* Patient Information */}
            <div className="mt-8">

              <h3 className="font-bold text-gray-900 mb-4">
                Patient Information
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <p className="text-xs text-gray-400 uppercase font-semibold">
                    Name
                  </p>

                  <p className="text-gray-800 font-medium mt-1">
                    {appointment.patientName ||
                      "Patient"}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400 uppercase font-semibold">
                    Email
                  </p>

                  <p className="text-gray-800 font-medium mt-1">
                    {appointment.userEmail ||
                      "Not available"}
                  </p>
                </div>

                {appointment.phone && (
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      Phone
                    </p>

                    <p className="text-gray-800 font-medium mt-1">
                      {appointment.phone}
                    </p>
                  </div>
                )}

              </div>

            </div>

            {/* Reason */}
            {appointment.reason && (
              <div className="mt-8">

                <h3 className="font-bold text-gray-900 mb-3">
                  Reason for Visit
                </h3>

                <div className="bg-gray-50 rounded-xl p-5">

                  <p className="text-gray-700 leading-relaxed">
                    {appointment.reason}
                  </p>

                </div>

              </div>
            )}

            {/* Created Date */}
            {appointment.createdAt && (
              <div className="mt-8 pt-6 border-t border-gray-100">

                <p className="text-sm text-gray-500">
                  Booking created on{" "}
                  <span className="font-medium text-gray-700">
                    {new Date(
                      appointment.createdAt
                    ).toLocaleString()}
                  </span>
                </p>

              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">

              {appointment.status ===
                "Upcoming" && (
                <button
                  onClick={handleCancel}
                  className="flex-1 border border-red-200 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50"
                >
                  Cancel Appointment
                </button>
              )}

              <button
                onClick={() =>
                  navigate("/appointments")
                }
                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50"
              >
                Back to Appointments
              </button>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AppointmentDetails;