import { createFileRoute, Link } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Story } from "@/components/site/Story";
import { Experience } from "@/components/site/Experience";
import { Dining } from "@/components/site/Dining";
import { Gallery } from "@/components/site/Gallery";
import { TourTeaser } from "@/components/site/TourTeaser";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { rooms } from "@/data/rooms";
import { fmtBDT } from "@/lib/availability";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Luxury Mangrove Resort In Sundarban | Nikunjo Valley" },
      {
        name: "description",
        content:
          "Nikunjo Valley — a luxury eco mangrove resort on the edge of the Sundarbans. Wooden river-view villas, cinematic boat tours, riverside dining and quiet nature.",
      },
      { property: "og:title", content: "Nikunjo Valley — Mangrove Resort, Sundarban" },
      { property: "og:description", content: "A haven of peace and beauty amidst secluded nature." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function VillasPreview() {
  return (
    <section className="py-32 md:py-40 px-6 lg:px-16 bg-mangrove text-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <p className="eyebrow text-sand mb-6">— Stay With Us</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] max-w-2xl">
              Wooden villas built into the
              <span className="italic text-sand"> living forest.</span>
            </h2>
          </div>
          <Link to="/rooms" className="text-sand hover:text-cream eyebrow self-start">
            All villas →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          {rooms.map((v, i) => (
            <motion.div
              key={v.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/rooms/$slug"
                params={{ slug: v.slug }}
                className="group cursor-pointer block"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
                  <img
                    src={v.hero}
                    alt={v.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mangrove/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 glass px-3 py-1.5">
                    <span className="font-display text-lg">{fmtBDT(v.price)}</span>
                    <span className="text-xs text-cream/60"> / night</span>
                  </div>
                </div>
                <h3 className="font-display text-2xl md:text-3xl mb-2 group-hover:text-sand transition-colors">
                  {v.name}
                </h3>
                <p className="italic text-cream/60 text-sm">{v.tagline}</p>
                <div className="mt-6 flex items-center justify-between border-t border-cream/15 pt-5">
                  <span className="eyebrow text-cream/60">View Villa</span>
                  <span className="text-sand transition-transform group-hover:translate-x-2">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-cream text-mangrove">
      <Nav />
      <Hero />
      <Story />
      <VillasPreview />
      <Experience />
      <TourTeaser />
      <Dining />
      <Gallery />
      <Footer />
      <FloatingCTA />
      <Toaster position="top-center" />
    </main>
  );
}
