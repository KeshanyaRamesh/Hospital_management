const APPOINTMENTS_KEY = "medicare_appointments";

/* =========================
   GET ALL APPOINTMENTS
========================= */

export const getAppointments = () => {
  const appointments =
    JSON.parse(localStorage.getItem(APPOINTMENTS_KEY)) || [];

  return appointments;
};


/* =========================
   SAVE ALL APPOINTMENTS
========================= */

export const saveAppointments = (appointments) => {
  localStorage.setItem(
    APPOINTMENTS_KEY,
    JSON.stringify(appointments)
  );
};


/* =========================
   ADD APPOINTMENT
========================= */

export const addAppointment = (appointment) => {
  const appointments = getAppointments();

  const newAppointment = {
    id: Date.now().toString(),

    ...appointment,

    status: "Upcoming",

    createdAt: new Date().toISOString(),
  };

  appointments.push(newAppointment);

  saveAppointments(appointments);

  return newAppointment;
};


/* =========================
   GET APPOINTMENT BY ID
========================= */

export const getAppointmentById = (id) => {
  const appointments = getAppointments();

  return appointments.find(
    (appointment) =>
      String(appointment.id) === String(id)
  );
};


/* =========================
   GET USER APPOINTMENTS
========================= */

export const getUserAppointments = (email) => {
  const appointments = getAppointments();

  return appointments.filter(
    (appointment) =>
      appointment.patientEmail === email
  );
};


/* =========================
   CANCEL APPOINTMENT
========================= */

export const cancelAppointment = (id) => {
  const appointments = getAppointments();

  const updatedAppointments =
    appointments.map((appointment) => {
      if (
        String(appointment.id) === String(id)
      ) {
        return {
          ...appointment,
          status: "Cancelled",
        };
      }

      return appointment;
    });

  saveAppointments(updatedAppointments);

  return updatedAppointments;
};


/* =========================
   DELETE APPOINTMENT
========================= */

export const deleteAppointment = (id) => {
  const appointments = getAppointments();

  const updatedAppointments =
    appointments.filter(
      (appointment) =>
        String(appointment.id) !== String(id)
    );

  saveAppointments(updatedAppointments);

  return updatedAppointments;
};