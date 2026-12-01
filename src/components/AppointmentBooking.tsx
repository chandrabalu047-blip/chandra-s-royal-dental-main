import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CalendarCheck, CheckCircle2, Clock3, Mail, Phone, Video } from "lucide-react";

import { createAppointmentRequest } from "../lib/appointments.functions";
import {
  appointmentRequestSchema,
  getClinicToday,
  type AppointmentRequestInput,
  type AppointmentType,
} from "../lib/appointment-schema";

const serviceOptions = [
  ["root-canal", "Root Canal Treatment"],
  ["teeth-whitening", "Teeth Whitening"],
  ["orthodontics", "Orthodontics"],
  ["dental-implants", "Dental Implants"],
  ["smile-makeover", "Smile Makeover"],
  ["family-dentistry", "Family Dentistry"],
] as const;

const timeOptions = [
  ["morning", "Morning · 9:00 AM–12:00 PM"],
  ["afternoon", "Afternoon · 12:00–4:00 PM"],
  ["evening", "Evening · 4:00–8:00 PM"],
] as const;

type FieldErrors = Partial<Record<keyof AppointmentRequestInput, string>>;
type Confirmation = {
  reference: string;
  appointmentType: AppointmentType;
  preferredDate: string;
  preferredTime: string;
};

const inputClass =
  "mt-2 w-full border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:ring-2 focus:ring-ring/20";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return <p id={id} className="mt-1.5 text-sm text-destructive">{message}</p>;
}

export function AppointmentBooking({
  appointmentType,
  onAppointmentTypeChange,
}: {
  appointmentType: AppointmentType;
  onAppointmentTypeChange: (type: AppointmentType) => void;
}) {
  const submitRequest = useServerFn(createAppointmentRequest);
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [minDate, setMinDate] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  useEffect(() => {
    setMinDate(getClinicToday());
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setErrors({});

    const form = new FormData(event.currentTarget);
    const input = {
      patientName: String(form.get("patientName") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      service: String(form.get("service") ?? ""),
      appointmentType,
      preferredDate: String(form.get("preferredDate") ?? ""),
      preferredTime: String(form.get("preferredTime") ?? ""),
      notes: String(form.get("notes") ?? ""),
      consent: form.get("consent") === "on",
      website: String(form.get("website") ?? ""),
    };

    const parsed = appointmentRequestSchema.safeParse(input);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {};
      for (const [field, messages] of Object.entries(flattened)) {
        if (messages?.[0]) nextErrors[field as keyof AppointmentRequestInput] = messages[0];
      }
      setErrors(nextErrors);
      return;
    }

    setPending(true);
    try {
      const result = await submitRequest({ data: parsed.data });
      setConfirmation(result);
      formRef.current?.reset();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "We could not save your request. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (confirmation) {
    const readableDate = new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${confirmation.preferredDate}T12:00:00`));
    const readableTime = timeOptions.find(([value]) => value === confirmation.preferredTime)?.[1];

    return (
      <div className="mx-auto max-w-3xl border border-accent p-8 text-center md:p-12" role="status">
        <CheckCircle2 className="mx-auto size-12 text-accent" aria-hidden />
        <h3 className="mt-5 font-display text-4xl font-semibold text-primary">Your request is with us</h3>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Thank you. Our team will contact you to confirm your {confirmation.appointmentType === "virtual" ? "virtual consultation" : "clinic appointment"}. Your preferred time is not final until confirmed.
        </p>
        <dl className="mx-auto mt-8 grid max-w-xl gap-px border border-border bg-border text-left sm:grid-cols-2">
          <div className="bg-background p-5">
            <dt className="text-xs font-bold uppercase tracking-widest text-accent">Reference</dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-primary">{confirmation.reference}</dd>
          </div>
          <div className="bg-background p-5">
            <dt className="text-xs font-bold uppercase tracking-widest text-accent">Preferred visit</dt>
            <dd className="mt-1 text-foreground">{readableDate}<br />{readableTime}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setErrors({});
          }}
          className="mt-8 border border-primary px-6 py-3 text-sm font-bold uppercase tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <div className="grid overflow-hidden border border-border lg:grid-cols-[0.8fr_1.2fr]">
      <div className="border-b border-border p-8 lg:border-b-0 lg:border-r lg:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Choose your visit</p>
        <div className="mt-6 space-y-4" role="radiogroup" aria-label="Appointment type">
          <label className={`flex cursor-pointer gap-4 border p-5 transition-colors ${appointmentType === "clinic" ? "border-accent" : "border-border"}`}>
            <input
              type="radio"
              name="appointmentType"
              value="clinic"
              checked={appointmentType === "clinic"}
              onChange={() => onAppointmentTypeChange("clinic")}
              className="mt-1 accent-[var(--color-primary)]"
            />
            <span>
              <CalendarCheck className="mb-3 size-6 text-primary" aria-hidden />
              <span className="block font-display text-2xl font-semibold text-primary">Clinic appointment</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">Meet our team for an examination, treatment or follow-up at the clinic.</span>
            </span>
          </label>
          <label className={`flex cursor-pointer gap-4 border p-5 transition-colors ${appointmentType === "virtual" ? "border-accent" : "border-border"}`}>
            <input
              type="radio"
              name="appointmentType"
              value="virtual"
              checked={appointmentType === "virtual"}
              onChange={() => onAppointmentTypeChange("virtual")}
              className="mt-1 accent-[var(--color-primary)]"
            />
            <span>
              <Video className="mb-3 size-6 text-primary" aria-hidden />
              <span className="block font-display text-2xl font-semibold text-primary">Virtual consultation</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">Request an online conversation. Our team will arrange the call details with you.</span>
            </span>
          </label>
        </div>
        <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
          <p className="flex items-center gap-3"><Clock3 className="size-4 text-accent" aria-hidden /> Mon–Sat · 9:00 AM–8:00 PM</p>
          <p className="flex items-center gap-3"><Phone className="size-4 text-accent" aria-hidden /> +91 98765 43210</p>
          <p className="flex items-center gap-3"><Mail className="size-4 text-accent" aria-hidden /> care@chandrasdental.com</p>
        </div>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="p-8 lg:p-10">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-foreground">
            Full name
            <input name="patientName" autoComplete="name" maxLength={100} required className={inputClass} placeholder="Your full name" aria-invalid={Boolean(errors.patientName)} aria-describedby={errors.patientName ? "patientName-error" : undefined} />
            <FieldError id="patientName-error" message={errors.patientName} />
          </label>
          <label className="text-sm font-bold text-foreground">
            Phone number
            <input name="phone" type="tel" autoComplete="tel" maxLength={20} required className={inputClass} placeholder="+91 98765 43210" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />
            <FieldError id="phone-error" message={errors.phone} />
          </label>
          <label className="text-sm font-bold text-foreground sm:col-span-2">
            Email address
            <input name="email" type="email" autoComplete="email" maxLength={255} required className={inputClass} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
            <FieldError id="email-error" message={errors.email} />
          </label>
          <label className="text-sm font-bold text-foreground sm:col-span-2">
            Treatment or concern
            <select name="service" required defaultValue="" className={inputClass} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined}>
              <option value="" disabled>Select a treatment</option>
              {serviceOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <FieldError id="service-error" message={errors.service} />
          </label>
          <label className="text-sm font-bold text-foreground">
            Preferred date
            <input name="preferredDate" type="date" min={minDate} required className={inputClass} aria-invalid={Boolean(errors.preferredDate)} aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined} />
            <FieldError id="preferredDate-error" message={errors.preferredDate} />
          </label>
          <label className="text-sm font-bold text-foreground">
            Preferred time
            <select name="preferredTime" required defaultValue="" className={inputClass} aria-invalid={Boolean(errors.preferredTime)} aria-describedby={errors.preferredTime ? "preferredTime-error" : undefined}>
              <option value="" disabled>Select a time window</option>
              {timeOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <FieldError id="preferredTime-error" message={errors.preferredTime} />
          </label>
          <label className="text-sm font-bold text-foreground sm:col-span-2">
            Anything we should know? <span className="font-normal text-muted-foreground">(optional)</span>
            <textarea name="notes" rows={3} maxLength={1000} className={inputClass} placeholder="A brief note about your concern. Please do not share detailed medical records here." aria-invalid={Boolean(errors.notes)} aria-describedby={errors.notes ? "notes-error" : undefined} />
            <FieldError id="notes-error" message={errors.notes} />
          </label>
        </div>

        <label className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden>
          Website<input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>

        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input name="consent" type="checkbox" required className="mt-1 size-4 shrink-0 accent-[var(--color-primary)]" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>I consent to Chandra's Dental contacting me by phone or email about this appointment request.</span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
        {formError ? <p className="mt-4 border border-destructive/40 p-3 text-sm text-destructive" role="alert">{formError}</p> : null}

        <button type="submit" disabled={pending} className="mt-7 w-full border border-primary bg-primary px-6 py-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60">
          {pending ? "Sending request…" : appointmentType === "virtual" ? "Request Virtual Consultation" : "Request Appointment"}
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">This is a request, not a confirmed booking. For severe pain, swelling or trauma, please call the clinic directly.</p>
      </form>
    </div>
  );
}
