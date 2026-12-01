import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { appointmentRequestSchema } from "./appointment-schema";

export const createAppointmentRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => appointmentRequestSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) {
      throw new Error("This request could not be submitted.");
    }

    const id = crypto.randomUUID();
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabasePublic.from("appointment_requests").insert({
      id,
      patient_name: data.patientName,
      email: data.email,
      phone: data.phone,
      service: data.service,
      appointment_type: data.appointmentType,
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      notes: data.notes || null,
      consent: data.consent,
      status: "pending",
    });

    if (error) {
      throw new Error("We could not save your request. Please call the clinic or try again.");
    }

    return {
      reference: `CD-${id.replaceAll("-", "").slice(0, 8).toUpperCase()}`,
      appointmentType: data.appointmentType,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
    };
  });
