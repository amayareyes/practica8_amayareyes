import { describe, expect, it } from "vitest";
import {
  appointmentMessage,
  localToday,
  validateAppointment,
  whatsappUrl,
  type Appointment,
} from "./clinic";

const valid: Appointment = {
  name: "Amaya Reyes",
  phone: "3337228659",
  service: "Esguinces",
  date: "2026-11-30",
  time: "10:00 a.m.",
  comments: "",
};
describe("Solicitudes de citas", () => {
  it("requires a full name", () =>
    expect(validateAppointment({ ...valid, name: " " }, "2026-11-30").name).toBeDefined());
  it("requires exactly 10 phone digits", () => {
    expect(validateAppointment(valid, "2026-11-30").phone).toBeUndefined();
    for (const phone of ["", "333722865", "33372286590", "33 7228659", "abcdefghij"])
      expect(validateAppointment({ ...valid, phone }, "2026-11-30").phone).toBeDefined();
  });
  it("requires one of the nine offered services", () => {
    expect(validateAppointment({ ...valid, service: "" }, "2026-11-30").service).toBeDefined();
    expect(
      validateAppointment({ ...valid, service: "Desconocido" }, "2026-11-30").service,
    ).toBeDefined();
    for (const service of [
      "Esguinces",
      "Parálisis facial",
      "Pre y postoperatorios",
      "Nervio ciático",
      "Masajes en general",
      "Sueroterapia",
      "Presoterapia",
      "Retiro de verrugas",
      "Enfermería en general",
    ])
      expect(validateAppointment({ ...valid, service }, "2026-11-30").service).toBeUndefined();
  });
  it("requires a desired date", () =>
    expect(validateAppointment({ ...valid, date: "" }, "2026-11-30").date).toBeDefined());
  it("rejects dates before today but permits today and future dates", () => {
    expect(validateAppointment({ ...valid, date: "2026-11-29" }, "2026-11-30").date).toBeDefined();
    expect(validateAppointment(valid, "2026-11-30").date).toBeUndefined();
    expect(
      validateAppointment({ ...valid, date: "2026-12-01" }, "2026-11-30").date,
    ).toBeUndefined();
  });
  it("requires a preferred time", () =>
    expect(validateAppointment({ ...valid, time: "" }, "2026-11-30").time).toBeDefined());
  it("allows optional comments", () =>
    expect(validateAppointment(valid, "2026-11-30")).toEqual({}));
  it("builds the requested encoded WhatsApp message pending confirmation", () => {
    const message = appointmentMessage({ ...valid, comments: "Por la mañana, ¡gracias!" });
    expect(message).toBe(
      "Hola, buen día. Me gustaría solicitar una cita en LTF Nancy Reyes M.\nNombre: Amaya Reyes\nTeléfono: 3337228659\nServicio: Esguinces\nFecha deseada: 2026-11-30\nHorario preferido: 10:00 a.m.\nComentarios: Por la mañana, ¡gracias!\nQuedo pendiente de su confirmación. ¡Gracias!",
    );
    const url = new URL(whatsappUrl(message));
    expect(url.origin + url.pathname).toBe("https://wa.me/523337228659");
    expect(url.searchParams.get("text")).toBe(message);
  });
  it("uses the visitor's local calendar date", () =>
    expect(localToday(new Date(2026, 10, 30, 0, 1))).toBe("2026-11-30"));
});
