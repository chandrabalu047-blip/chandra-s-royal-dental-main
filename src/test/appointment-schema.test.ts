import { describe, expect, it } from "vitest";

import { appointmentRequestSchema } from "@/lib/appointment-schema";

const validRequest = {
  patientName: "Anita Rao",
  email: "anita@example.com",
  phone: "+91 98765 43210",
  service: "teeth-whitening",
  appointmentType: "virtual",
  preferredDate: "2099-12-15",
  preferredTime: "morning",
  notes: "I would like to discuss whitening.",
  consent: true,
  website: "",
};

describe("appointment request validation", () => {
  it("accepts a complete virtual consultation request", () => {
    expect(appointmentRequestSchema.safeParse(validRequest).success).toBe(true);
  });

  it("rejects a preferred date in the past", () => {
    const result = appointmentRequestSchema.safeParse({ ...validRequest, preferredDate: "2000-01-01" });
    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.preferredDate?.[0]).toBe("Choose today or a future date");
  });

  it("requires consent before the clinic can contact the patient", () => {
    const result = appointmentRequestSchema.safeParse({ ...validRequest, consent: false });
    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.consent?.[0]).toBe("Please consent to being contacted about this request");
  });

  it("rejects a treatment that the clinic does not offer", () => {
    expect(appointmentRequestSchema.safeParse({ ...validRequest, service: "unknown-treatment" }).success).toBe(false);
  });
});
