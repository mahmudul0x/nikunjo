import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Play, Compass } from "lucide-react";
import boatTour from "@/assets/boat-tour.jpg";

export function TourTeaser() {
  return (
    <section className="relative py-32 md:py-40 px-6 lg:px-16 bg-mangrove text-cream overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img src={boatTour} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-mangrove via-mangrove/70 to-mangrove/40" />
      </div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="md:col-span-7"
        >
          <p className="eyebrow text-sand mb-6">— Virtual Resort Tour</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            Step inside before
            <span className="italic text-sand"> you arrive.</span>
          </h2>
          <p className="mt-6 text-cream/75 max-w-xl text-lg font-light">
            Drift through the resort in cinematic 360° — from the jetty to the
            mangrove boardwalk to your private deck. Turn on the forest sound
            and let the Sundarbans come to you.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/tour"
              className="group inline-flex items-center gap-3 bg-sand text-mangrove px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-cream transition-all"
            >
              <Play size={14} /> Take the Virtual Tour
            </Link>
            <Link
              to="/rooms"
              className="inline-flex items-center gap-3 border border-cream/40 text-cream px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-cream/10 transition-all"
            >
              <Compass size={14} /> Browse Villas
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="md:col-span-5"
        >
          <div className="grid grid-cols-3 gap-3">
            {["Jetty Arrival", "Mangrove Walk", "River Deck"].map((s, i) => (
              <div key={s} className="aspect-[3/4] glass p-4 flex flex-col justify-end">
                <div className="font-display text-2xl text-sand">0{i + 1}</div>
                <div className="eyebrow text-cream/70 mt-1 text-[0.55rem]">{s}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
