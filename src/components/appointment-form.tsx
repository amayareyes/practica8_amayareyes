import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  appointmentMessage,
  localToday,
  services,
  validateAppointment,
  whatsappUrl,
  type Appointment,
  type AppointmentErrors,
} from "@/lib/clinic";

const initial: Appointment = { name: "", phone: "", service: "", date: "", time: "", comments: "" };

export function AppointmentForm() {
  const [data, setData] = useState<Appointment>(initial);
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [sent, setSent] = useState(false);
  const [requestUrl, setRequestUrl] = useState("");
  const update = (field: keyof Appointment, value: string) => {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setSent(false);
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAppointment(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      if (first) document.getElementById(`appointment-${first}`)?.focus();
      return;
    }
    const url = whatsappUrl(appointmentMessage(data));
    setRequestUrl(url);
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const attrs = (field: keyof Appointment) => ({
    id: `appointment-${field}`,
    name: field,
    value: data[field],
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `error-${field}` : undefined,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => update(field, event.target.value),
    className: "form-control",
  });
  const error = (field: keyof Appointment) =>
    errors[field] ? (
      <p id={`error-${field}`} className="text-xs text-destructive" role="alert">
        {errors[field]}
      </p>
    ) : null;
  return (
    <form onSubmit={submit} noValidate className="grid gap-5" aria-label="Solicitud de cita">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="appointment-name">
            Nombre completo <span className="text-primary">*</span>
          </label>
          <input
            {...attrs("name")}
            autoComplete="name"
            placeholder="Tu nombre completo"
            required
            maxLength={120}
          />
          {error("name")}
        </div>
        <div className="form-field">
          <label htmlFor="appointment-phone">
            Teléfono <span className="text-primary">*</span>
          </label>
          <input
            {...attrs("phone")}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10 dígitos"
            required
            maxLength={10}
          />
          {error("phone")}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="appointment-service">
          Servicio de interés <span className="text-primary">*</span>
        </label>
        <select {...attrs("service")} required>
          <option value="">Selecciona un servicio</option>
          {services.map((service) => (
            <option key={service.name}>{service.name}</option>
          ))}
        </select>
        {error("service")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="appointment-date">
            Fecha deseada <span className="text-primary">*</span>
          </label>
          <input {...attrs("date")} type="date" min={localToday()} required />
          {error("date")}
        </div>
        <div className="form-field">
          <label htmlFor="appointment-time">
            Horario preferido <span className="text-primary">*</span>
          </label>
          <select {...attrs("time")} required>
            <option value="">Selecciona un horario</option>
            {[
              "10:00 a.m.",
              "11:00 a.m.",
              "12:00 p.m.",
              "1:00 p.m.",
              "2:00 p.m.",
              "3:00 p.m.",
              "4:00 p.m.",
              "5:00 p.m.",
              "6:00 p.m.",
              "7:00 p.m.",
            ].map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
          {error("time")}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="appointment-comments">
          Comentarios <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <textarea
          {...attrs("comments")}
          placeholder="¿Hay algo sobre tu horario que quieras comentarnos?"
          maxLength={1000}
        />
      </div>
      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        La solicitud se envía por WhatsApp. Tu cita queda pendiente de confirmación por el
        consultorio. No incluyas información médica.
      </p>
      <Button type="submit" variant="clinic" size="appointment" className="w-full">
        <MessageCircle />
        Solicitar cita por WhatsApp
        <ArrowUpRight />
      </Button>
      {sent && (
        <div role="status" className="rounded-md border border-primary/25 bg-secondary p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-semibold text-primary">
                Tu solicitud está lista para enviar
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Se abrió WhatsApp con tus datos. Envía el mensaje para solicitar tu cita; queda
                pendiente de confirmación.
              </p>
              <Button asChild variant="link" className="mt-2 h-auto p-0 text-xs">
                <a href={requestUrl} target="_blank" rel="noopener noreferrer">
                  Abrir solicitud en WhatsApp <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
