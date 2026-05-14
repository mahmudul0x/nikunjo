import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import spa from "@/assets/service-spa.jpg";
import boatSafari from "@/assets/service-boat-safari.jpg";
import yoga from "@/assets/service-yoga.jpg";
import dining from "@/assets/dining.jpg";
import bonfire from "@/assets/gallery-bonfire.jpg";
import villaInterior from "@/assets/villa-interior.jpg";

const services = [
  {
    img: spa,
    eyebrow: "01 · Wellness",
    title: "Forest Spa Pavilion",
    body: "Open-air massages with cold-pressed mustard and coconut oils, drawn from local Khulna farms. Couple rituals on request.",
  },
  {
    img: boatSafari,
    eyebrow: "02 · Adventure",
    title: "Naturalist Boat Safari",
    body: "Glide through narrow mangrove channels with our resident naturalist — sunrise, sunset and full-day expeditions.",
  },
  {
    img: yoga,
    eyebrow: "03 · Mind",
    title: "Sunrise Yoga & Meditation",
    body: "Daily 6 am sessions on the lotus deck, guided by our in-house teacher. Private one-on-one lessons available.",
  },
  {
    img: bonfire,
    eyebrow: "04 · Evenings",
    title: "Bonfire & Folk Music",
    body: "Lantern-lit gatherings on the riverbank with Bengali baul singers, warm tea and locally distilled spirits.",
  },
  {
    img: villaInterior,
    eyebrow: "05 · Concierge",
    title: "Private Concierge",
    body: "From airport transfers to in-villa chefs, surprise anniversaries and bespoke itineraries — a single point of care.",
  },
  {
    img: dining,
    eyebrow: "06 · Celebrations",
    title: "Weddings & Retreats",
    body: "Intimate weddings, corporate offsites and wellness retreats — bespoke packages for groups of 10 to 80.",
  },
];

export function Services() {
  return (
    <section className="py-28 md:py-40 px-6 lg:px-16 bg-cream text-mangrove">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow text-forest mb-6">— Services & Experiences</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
              Six quiet ways to
              <span className="italic text-forest"> spend your days.</span>
            </h2>
          </div>
          <Link
            to="/contact"
            className="eyebrow text-forest hover:text-mangrove self-start md:self-end"
          >
            Curate my stay →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden bg-mist mb-5">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                />
              </div>
              <p className="eyebrow text-forest mb-3">{s.eyebrow}</p>
              <h3 className="font-display text-2xl md:text-3xl mb-3">
                {s.title}
              </h3>
              <p className="text-mangrove/75 leading-relaxed font-light">
                {s.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
