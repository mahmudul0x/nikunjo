import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Services } from "@/components/site/Services";
import heroAerial from "@/assets/hero-aerial.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Experiences | Nikunjo Valley Mangrove Resort" },
      {
        name: "description",
        content:
          "Forest spa, naturalist boat safaris, sunrise yoga, lantern bonfires, private concierge and bespoke wedding & retreat planning at Nikunjo Valley.",
      },
      { property: "og:title", content: "Services & Experiences — Nikunjo Valley" },
      {
        property: "og:description",
        content:
          "Wellness, adventure and concierge services curated at the edge of the Sundarbans.",
      },
      { property: "og:image", content: heroAerial },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main className="bg-cream text-mangrove">
      <Nav />

      {/* Hero */}
      <section className="relative h-[70svh] min-h-[480px] overflow-hidden">
        <img
          src={heroAerial}
          alt="Aerial view of Nikunjo Valley"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mangrove/40 via-mangrove/30 to-mangrove/80" />
        <div className="relative z-10 h-full flex flex-col justify-end pb-20 px-6 lg:px-16 max-w-7xl mx-auto text-cream">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <p className="eyebrow text-sand mb-6">— Services</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[0.95] max-w-3xl">
              Quiet luxuries,
              <span className="italic text-sand"> shaped by the forest.</span>
            </h1>
            <p className="mt-8 text-cream/80 max-w-xl text-lg font-light">
              Wellness, adventure, dining and concierge — every service at
              Nikunjo Valley is hand-built around one idea: stillness.
            </p>
          </motion.div>
        </div>
      </section>

      <Services />

      {/* CTA */}
      <section className="bg-mangrove text-cream py-28 px-6 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="eyebrow text-sand mb-6">— Plan With Us</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">
            Tell us how you want to feel.
            <span className="italic text-sand"> We'll do the rest.</span>
          </h2>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center px-8 py-4 text-xs tracking-[0.25em] uppercase border border-sand text-sand hover:bg-sand hover:text-mangrove transition-all"
          >
            Speak to a Concierge
          </Link>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </main>
  );
}
