import { z } from "zod";

export const appointmentServices = [
  "root-canal",
  "teeth-whitening",
  "orthodontics",
  "dental-implants",
  "smile-makeover",
  "family-dentistry",
] as const;

export const appointmentTimeSlots = ["morning", "afternoon", "evening"] as const;

export function getClinicToday(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export const appointmentRequestSchema = z.object({
  patientName: z.string().trim().min(2, "Enter your full name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email must be under 255 characters"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "Phone number must be under 20 characters")
    .regex(/^[+0-9][0-9\s()-]+$/, "Use only numbers and common phone symbols"),
  service: z.enum(appointmentServices, "Choose a treatment"),
  appointmentType: z.enum(["clinic", "virtual"]),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a preferred date")
    .refine((date) => date >= getClinicToday(), "Choose today or a future date"),
  preferredTime: z.enum(appointmentTimeSlots, "Choose a preferred time"),
  notes: z.string().trim().max(1000, "Notes must be under 1,000 characters"),
  consent: z.boolean().refine((value) => value, "Please consent to being contacted about this request"),
  website: z.string().max(0),
});

export type AppointmentRequestInput = z.infer<typeof appointmentRequestSchema>;
export type AppointmentType = AppointmentRequestInput["appointmentType"];
