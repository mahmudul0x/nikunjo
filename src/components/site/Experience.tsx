import { motion } from "framer-motion";
import boatTour from "@/assets/boat-tour.jpg";
import wildlife from "@/assets/wildlife.jpg";
import riverSunset from "@/assets/river-sunset.jpg";

const items = [
  { img: boatTour, title: "Mangrove Boat Tours", meta: "3 hr · Guided", desc: "Drift through tidal channels beneath a cathedral of mangrove canopy." },
  { img: wildlife, title: "Wildlife & Bird Watching", meta: "Sunrise · 2 hr", desc: "Track Bengal tigers, kingfishers and herons with local naturalists." },
  { img: riverSunset, title: "Sunset River Cruise", meta: "Golden hour", desc: "Sail into golden water as the forest hushes for the night." },
];

export function Experience() {
  return (
    <section id="experience" className="py-32 md:py-40 px-6 lg:px-16 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <p className="eyebrow text-forest mb-6">— Sundarban Experience</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-mangrove">
            Cinematic moments,
            <span className="italic text-forest"> woven by the tide.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden bg-mangrove text-cream aspect-[4/5]"
            >
              <img
                src={it.img}
                alt={it.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 transition-all duration-[1500ms] group-hover:opacity-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mangrove via-mangrove/30 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <p className="eyebrow text-sand mb-3">{it.meta}</p>
                <h3 className="font-display text-3xl md:text-4xl mb-3">{it.title}</h3>
                <p className="text-cream/75 text-sm leading-relaxed max-w-xs">{it.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
