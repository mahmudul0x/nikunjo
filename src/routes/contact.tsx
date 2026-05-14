import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { MapPin, Phone, Mail } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Booking } from "@/components/site/Booking";

const searchSchema = z.object({
  room: z.string().optional(),
});

export const Route = createFileRoute("/contact")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Contact & Reservations | Nikunjo Valley" },
      {
        name: "description",
        content:
          "Reserve your stay at Nikunjo Valley. Real-time availability, transparent pricing, confirmation via WhatsApp.",
      },
      { property: "og:title", content: "Reserve Your Stay — Nikunjo Valley" },
      {
        property: "og:description",
        content: "Begin the quiet journey. Live availability and instant confirmation.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="bg-cream text-mangrove">
      <Nav />

      <section className="pt-40 pb-16 px-6 lg:px-16 bg-mangrove text-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-sand mb-6">— Contact & Reservations</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.02]">
              Begin the
              <span className="italic text-sand"> quiet journey.</span>
            </h1>
          </div>
          <div className="md:col-span-5 space-y-5 self-end">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 text-sand shrink-0" />
              <span className="text-cream/85">
                Kailashgonj, Dacope, Khulna 9272, Bangladesh
              </span>
            </div>
            <a
              href="tel:01794661818"
              className="flex items-center gap-3 text-cream/85 hover:text-sand"
            >
              <Phone size={18} className="text-sand" />
              <span>01794-661818</span>
            </a>
            <a
              href="mailto:nikunjovalley@gmail.com"
              className="flex items-center gap-3 text-cream/85 hover:text-sand"
            >
              <Mail size={18} className="text-sand" />
              <span>nikunjovalley@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      <Booking />

      <Footer />
      <FloatingCTA />
    </main>
  );
}
