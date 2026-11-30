export const clinic = {
  name: "LTF Nancy Reyes M",
  phone: "33 3722 8659",
  whatsapp: "523337228659",
  address: "Privada Francisco Contreras, El Verde, San José el Verde, Jalisco, México. CP 45696",
  hours: "Lunes a sábado, de 10:00 a.m. a 7:00 p.m.",
};

export const services = [
  {
    name: "Esguinces",
    description: "Atención y acompañamiento para el cuidado de tus articulaciones.",
    icon: "joint",
  },
  {
    name: "Parálisis facial",
    description: "Atención personalizada enfocada en el movimiento y cuidado facial.",
    icon: "face",
  },
  {
    name: "Pre y postoperatorios",
    description: "Acompañamiento en tu preparación y recuperación quirúrgica.",
    icon: "heart",
  },
  {
    name: "Nervio ciático",
    description: "Atención para las molestias relacionadas con el nervio ciático.",
    icon: "spine",
  },
  {
    name: "Masajes en general",
    description: "Un espacio para el cuidado corporal, la relajación y tu bienestar.",
    icon: "hands",
  },
  {
    name: "Sueroterapia",
    description: "Consulta la disponibilidad y valoración para este servicio complementario.",
    icon: "drop",
  },
  {
    name: "Presoterapia",
    description: "Atención complementaria con equipos de compresión neumática.",
    icon: "activity",
  },
  {
    name: "Retiro de verrugas",
    description: "Consulta las opciones de atención y valoración para el retiro de verrugas.",
    icon: "sparkle",
  },
  {
    name: "Enfermería en general",
    description: "Cuidados y atención de enfermería de acuerdo con tus necesidades.",
    icon: "cross",
  },
] as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const generalWhatsapp = whatsappUrl(
  `Hola, quisiera obtener información sobre los servicios de ${clinic.name}.`,
);
export const mapsSearch = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinic.name}, ${clinic.address}`)}`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.address)}`;

export type Appointment = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  comments: string;
};
export type AppointmentErrors = Partial<Record<keyof Appointment, string>>;
export function localToday(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
export function validateAppointment(data: Appointment, today = localToday()): AppointmentErrors {
  const errors: AppointmentErrors = {};
  if (!data.name.trim()) errors.name = "Escribe tu nombre completo.";
  if (!/^\d{10}$/.test(data.phone.trim()))
    errors.phone = "Escribe un teléfono de 10 dígitos, sin espacios.";
  if (!services.some((service) => service.name === data.service))
    errors.service = "Selecciona un servicio.";
  if (!data.date) errors.date = "Selecciona la fecha deseada.";
  else if (
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    Number.isNaN(Date.parse(`${data.date}T12:00:00`))
  )
    errors.date = "Selecciona una fecha válida.";
  else if (data.date < today) errors.date = "La fecha no puede ser anterior a hoy.";
  if (!data.time) errors.time = "Selecciona tu horario preferido.";
  return errors;
}
export function appointmentMessage(data: Appointment) {
  return `Hola, buen día. Me gustaría solicitar una cita en LTF Nancy Reyes M.\nNombre: ${data.name.trim()}\nTeléfono: ${data.phone.trim()}\nServicio: ${data.service}\nFecha deseada: ${data.date}\nHorario preferido: ${data.time}\nComentarios: ${data.comments.trim()}\nQuedo pendiente de su confirmación. ¡Gracias!`;
}
