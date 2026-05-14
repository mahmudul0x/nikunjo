import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { rooms } from "@/data/rooms";
import { fmtBDT } from "@/lib/availability";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Villas & Rooms | Nikunjo Valley Mangrove Resort" },
      {
        name: "description",
        content:
          "Explore our handcrafted wooden villas — riverside cottages, honeymoon suites and family forest retreats on the edge of the Sundarbans.",
      },
      { property: "og:title", content: "Villas & Rooms — Nikunjo Valley" },
      {
        property: "og:description",
        content: "Wooden villas built into the living forest, by the Sundarban river.",
      },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <main className="bg-cream text-mangrove">
      <Nav />

      <section className="pt-40 pb-20 px-6 lg:px-16 bg-mangrove text-cream">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow text-sand mb-6">— Stay With Us</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.02] max-w-3xl">
            Wooden villas built into the
            <span className="italic text-sand"> living forest.</span>
          </h1>
          <p className="mt-6 max-w-xl text-cream/75">
            Three intimate villa types, each with its own atmosphere. Choose
            yours — then preview the room in 360° before you book.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-24">
          {rooms.map((r, i) => (
            <motion.article
              key={r.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={`grid md:grid-cols-12 gap-10 items-center ${
                i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="md:col-span-7">
                <div className="aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={r.hero}
                    alt={r.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-5">
                <p className="eyebrow text-forest mb-4">Villa 0{i + 1}</p>
                <h2 className="font-display text-4xl md:text-5xl leading-tight">
                  {r.name}
                </h2>
                <p className="mt-4 italic text-forest">{r.tagline}</p>
                <p className="mt-4 text-mangrove/70 leading-relaxed">{r.description}</p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mangrove/70">
                  <span>Sleeps {r.sleeps}</span>
                  <span>{r.size}</span>
                  <span>From {fmtBDT(r.price)} / night</span>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/rooms/$slug"
                    params={{ slug: r.slug }}
                    className="inline-flex items-center gap-3 bg-mangrove text-cream px-7 py-3.5 text-xs tracking-[0.25em] uppercase hover:bg-forest transition-all"
                  >
                    View Villa →
                  </Link>
                  <Link
                    to="/contact"
                    search={{ room: r.slug }}
                    className="inline-flex items-center gap-3 border border-mangrove/30 text-mangrove px-7 py-3.5 text-xs tracking-[0.25em] uppercase hover:bg-mangrove hover:text-cream transition-all"
                  >
                    Book This Villa
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </main>
  );
}
