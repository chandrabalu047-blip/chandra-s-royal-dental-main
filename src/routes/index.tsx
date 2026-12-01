import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarDays,
  Check,
  GraduationCap,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";

import drMeera from "../assets/dr-chandra.jpg";
import drArjun from "../assets/dr-arjun.jpg";
import drAnanya from "../assets/dr-meera.jpg";
import clinicRoom from "../assets/clinic-room.jpg";
import clinicLounge from "../assets/clinic-lounge.jpg";
import { AppointmentBooking } from "../components/AppointmentBooking";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import type { AppointmentType } from "../lib/appointment-schema";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chandra's Dental — Royal Care for Your Smile" },
      { name: "description", content: "Expert dental care, online booking, virtual consultations and interactive smile results at Chandra's Dental." },
      { property: "og:title", content: "Chandra's Dental — Royal Care for Your Smile" },
      { property: "og:description", content: "Expert dental care, online booking, virtual consultations and interactive smile results at Chandra's Dental." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["About", "#about"],
  ["Doctors", "#doctors"],
  ["Services", "#services"],
  ["Results", "#results"],
  ["Clinic", "#clinic"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
] as const;

const doctors = [
  { img: drMeera, name: "Dr. Meera Sharma", title: "BDS, MDS — Founder & Chief Dentist", spec: "Endodontics & General Dentistry", text: "Over 20 years of gentle, precise care, specialising in painless root canal treatment and restorative dentistry." },
  { img: drArjun, name: "Dr. Arjun Mehta", title: "MDS — Orthodontics", spec: "Braces & Clear Aligners", text: "Crafts confident smiles for children and adults with modern braces, invisible aligners and jaw alignment." },
  { img: drAnanya, name: "Dr. Ananya Sharma", title: "BDS — Cosmetic Dentist", spec: "Whitening & Smile Design", text: "Brings artistry to every smile through professional whitening, veneers and complete smile makeovers." },
];

const featuredServices = [
  {
    id: "root-canal",
    number: "01",
    name: "Root Canal Treatment",
    text: "Save an infected or badly damaged natural tooth with comfortable, precise treatment. Digital imaging helps us diagnose the problem, while modern rotary instruments make cleaning and sealing the tooth efficient.",
    details: ["Digital X-ray diagnosis and local anaesthesia", "Single-visit treatment for suitable cases", "Crown planning to protect the treated tooth"],
  },
  {
    id: "teeth-whitening",
    number: "02",
    name: "Teeth Whitening",
    text: "Lift stains caused by coffee, tea and everyday life with dentist-supervised whitening. We first assess your teeth and gums, then tailor treatment to brighten your smile while prioritising comfort and enamel safety.",
    details: ["Shade assessment before treatment", "Professional-strength, supervised whitening", "Personalised aftercare to maintain brightness"],
  },
  {
    id: "orthodontics",
    number: "03",
    name: "Orthodontics",
    text: "Straighten crowded, spaced or misaligned teeth with a plan designed around your bite, facial profile and lifestyle. Choose from modern braces or discreet clear aligners for children, teens and adults.",
    details: ["Bite assessment and digital smile planning", "Metal, ceramic and clear-aligner options", "Regular reviews and retention guidance"],
  },
];

const additionalServices = [
  { number: "04", name: "Dental Implants", text: "Replace missing teeth with natural-looking, lasting implants planned around your bone health, bite and smile." },
  { number: "05", name: "Smile Makeovers", text: "Combine veneers, bonding and contouring in a considered plan that complements your face and personality." },
  { number: "06", name: "Family Dentistry", text: "Gentle check-ups, professional cleanings, fillings and preventive guidance for every generation." },
];

const certifications = [
  { icon: BadgeCheck, title: "Registration & Accreditation", text: "Clinic registration and practitioner credential details are available for verification on request." },
  { icon: GraduationCap, title: "Specialist-Led Care", text: "BDS and MDS qualifications support treatment planned by doctors with relevant advanced training." },
  { icon: ShieldCheck, title: "Sterilisation Protocols", text: "Instrument sterilisation, clinical hygiene checks and protective barriers are integral to every visit." },
  { icon: ScanLine, title: "Digital Diagnostics", text: "Digital X-rays and modern imaging support precise diagnosis and clearly explained treatment plans." },
];

const testimonials = [
  { quote: "I dreaded my root canal, but Dr. Meera made it completely painless. The clinic feels like a five-star hotel.", name: "Rajesh K." },
  { quote: "My daughter's braces journey with Dr. Arjun was smooth and the results are beautiful. Truly caring team.", name: "Priya N." },
  { quote: "The whitening results were stunning in a single visit. I smile with confidence at every photo now.", name: "Sneha R." },
];

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 text-accent" aria-hidden>
      <span className="h-px w-16 bg-accent" />
      <span className="text-lg">✦</span>
      <span className="h-px w-16 bg-accent" />
    </div>
  );
}

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-14 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold text-primary md:text-5xl">{title}</h2>
      <div className="mt-5"><Ornament /></div>
    </div>
  );
}

function Index() {
  const [appointmentType, setAppointmentType] = useState<AppointmentType>("clinic");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="border-b border-border">
          <div className="mx-auto flex max-w-6xl justify-between gap-4 px-6 py-2 text-xs text-muted-foreground">
            <span>Mon–Sat · 9:00 AM – 8:00 PM</span>
            <span className="hidden sm:inline">+91 98765 43210 · care@chandrasdental.com</span>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
          <a href="#top" className="min-w-0">
            <span className="block font-display text-3xl font-bold leading-none text-primary">Chandra's Dental</span>
            <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.35em] text-accent">Est. 2004 · Royal Smile Care</span>
          </a>
          <nav className="hidden gap-5 lg:flex" aria-label="Main navigation">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="font-display text-lg text-foreground transition-colors hover:text-primary">{label}</a>
            ))}
          </nav>
          <a href="#booking" onClick={() => setAppointmentType("clinic")} className="shrink-0 border border-primary bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-background hover:text-primary">
            Book Visit
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Welcome to Chandra's Dental</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-primary md:text-6xl">
              Where Every Smile Is Treated Like Royalty
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Two decades of trusted, gentle dentistry in an elegant setting — from painless root canals to radiant whitening and perfectly aligned smiles.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#booking" onClick={() => setAppointmentType("clinic")} className="border border-primary bg-primary px-7 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground hover:opacity-90">Book an Appointment</a>
              <a href="#services" className="border border-accent px-7 py-3 text-sm font-bold uppercase tracking-widest text-primary hover:bg-accent/10">Our Services</a>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[["20+", "Years of care"], ["15k", "Happy patients"], ["4.9★", "Patient rating"]].map(([number, label]) => (
                <div key={label}><dt className="font-display text-3xl font-bold text-primary">{number}</dt><dd className="text-sm text-muted-foreground">{label}</dd></div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 border border-accent" aria-hidden />
            <img src={clinicLounge} alt="Elegant reception lounge at Chandra's Dental" width={1280} height={864} fetchPriority="high" className="relative aspect-[4/5] w-full object-cover" />
          </div>
        </section>

        <section id="about" className="mx-auto max-w-3xl scroll-mt-32 px-6 py-20 text-center">
          <Heading eyebrow="Our Legacy" title="Care Rooted in Trust" />
          <p className="text-lg leading-relaxed text-muted-foreground">
            Founded on the belief that dental care should feel as reassuring as it is excellent, Chandra's Dental pairs time-honoured hospitality with modern technology. Every visit is unhurried, every plan explained, and every patient welcomed like family.
          </p>
        </section>

        <section id="doctors" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="Meet the Specialists" title="Our Distinguished Doctors" />
          <div className="grid gap-10 md:grid-cols-3">
            {doctors.map((doctor) => (
              <article key={doctor.name} className="border border-border p-4 text-center">
                <img src={doctor.img} alt={doctor.name} width={768} height={960} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-accent">{doctor.spec}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-primary">{doctor.name}</h3>
                <p className="mt-1 text-sm italic text-muted-foreground">{doctor.title}</p>
                <p className="mt-4 pb-4 leading-relaxed text-muted-foreground">{doctor.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="What We Offer" title="Treatments & Services" />
          <div className="space-y-8">
            {featuredServices.map((service) => (
              <article key={service.id} className="grid gap-8 border border-border p-8 md:grid-cols-[0.85fr_1.15fr] md:p-10">
                <div>
                  <span className="font-display text-5xl text-accent">{service.number}</span>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-primary">{service.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{service.text}</p>
                  <a href="#booking" onClick={() => setAppointmentType("clinic")} className="mt-6 inline-block border-b border-accent pb-1 text-sm font-bold uppercase tracking-widest text-primary hover:text-accent">Discuss this treatment</a>
                </div>
                <ul className="grid content-center gap-4 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-foreground">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-accent text-accent"><Check className="size-4" aria-hidden /></span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-px grid gap-px border border-border bg-border md:grid-cols-3">
            {additionalServices.map((service) => (
              <article key={service.name} className="bg-background p-8">
                <span className="font-display text-4xl text-accent">{service.number}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-primary">{service.name}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="results" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="Smile Transformations" title="See the Difference" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <BeforeAfterSlider />
            <div>
              <Sparkles className="size-8 text-accent" aria-hidden />
              <h3 className="mt-5 font-display text-3xl font-semibold text-primary">A Brighter Smile, Revealed</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Explore an illustrative professional-whitening result with our interactive comparison. Every smile begins with a personal assessment, so your dentist can recommend a realistic shade and treatment plan for you.
              </p>
              <a href="#booking" onClick={() => setAppointmentType("clinic")} className="mt-7 inline-block border border-primary px-6 py-3 text-sm font-bold uppercase tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground">Ask About Whitening</a>
            </div>
          </div>
        </section>

        <section id="virtual" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <div className="grid gap-12 border-y border-accent py-14 lg:grid-cols-2">
            <div>
              <Video className="size-9 text-accent" aria-hidden />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-accent">Virtual Consultation</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-primary md:text-5xl">Expert Advice, Wherever You Are</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Discuss a concern, explore treatment options or check in after care without travelling to the clinic. Request your preferred time and our team will arrange the online consultation details with you.
              </p>
              <a href="#booking" onClick={() => setAppointmentType("virtual")} className="mt-8 inline-block border border-primary bg-primary px-7 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground hover:opacity-90">Request a Virtual Visit</a>
              <p className="mt-4 text-sm italic text-muted-foreground">Virtual visits are not for dental emergencies or procedures that require an in-person examination.</p>
            </div>
            <ol className="grid content-center gap-px border border-border bg-border">
              {[
                ["01", "Choose your time", "Select Virtual consultation in the booking form and tell us what you would like to discuss."],
                ["02", "Speak with the clinic", "Our team confirms your appointment and arranges the call details directly with you."],
                ["03", "Understand your next steps", "Receive initial guidance and, when needed, a plan for an in-clinic examination or treatment."],
              ].map(([number, title, text]) => (
                <li key={number} className="flex gap-5 bg-background p-6">
                  <span className="font-display text-3xl text-accent">{number}</span>
                  <span><strong className="block font-display text-2xl font-semibold text-primary">{title}</strong><span className="mt-1 block leading-relaxed text-muted-foreground">{text}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="clinic" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="Step Inside" title="Our Clinic" />
          <div className="grid gap-8 md:grid-cols-2">
            {[[clinicRoom, "Private treatment suite with modern equipment", "Treatment Suites"], [clinicLounge, "Classic reception and waiting lounge", "Reception Lounge"]].map(([src, alt, caption]) => (
              <figure key={caption} className="border border-border p-3">
                <img src={src} alt={alt} width={1280} height={864} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                <figcaption className="py-4 text-center font-display text-2xl text-primary">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="Trust & Accountability" title="Certifications & Clinical Standards" />
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((credential) => {
              const Icon = credential.icon;
              return (
                <article key={credential.title} className="bg-background p-7 text-center">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-accent text-primary"><Icon className="size-7" aria-hidden /></span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-primary">{credential.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{credential.text}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-center text-sm italic text-muted-foreground">Ask our team if you would like to verify current registration or accreditation certificates before your visit.</p>
        </section>

        <section id="testimonials" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="Kind Words" title="What Our Patients Say" />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="border border-border p-8 text-center">
                <p className="text-accent" aria-label="5 stars">★★★★★</p>
                <p className="mt-4 font-display text-xl italic leading-relaxed text-foreground">“{testimonial.quote}”</p>
                <footer className="mt-6 text-sm font-bold uppercase tracking-widest text-primary">— {testimonial.name}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="booking" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-20">
          <Heading eyebrow="Appointments" title="Your Smile, At Your Convenience" />
          <p className="mx-auto -mt-8 mb-12 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground">
            Choose a clinic appointment or virtual consultation, share your preferred time, and our team will contact you to confirm.
          </p>
          <AppointmentBooking appointmentType={appointmentType} onAppointmentTypeChange={setAppointmentType} />
        </section>
      </main>

      <footer id="contact" className="scroll-mt-32 border-t-4 border-double border-accent">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold text-primary">Chandra's Dental</p>
            <p className="mt-3 text-muted-foreground">Royal care for healthy, beautiful smiles since 2004.</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-primary">Visit Us</h3>
            <p className="mt-3 text-muted-foreground">12 Palace Road, Bengaluru 560001</p>
            <p className="text-muted-foreground">Mon–Sat · 9:00 AM – 8:00 PM</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-primary">Book an Appointment</h3>
            <p className="mt-3 text-muted-foreground">+91 98765 43210</p>
            <p className="text-muted-foreground">care@chandrasdental.com</p>
            <a href="#booking" className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:text-accent"><CalendarDays className="size-4" aria-hidden /> Request online</a>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
          © 2026 Chandra's Dental. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
