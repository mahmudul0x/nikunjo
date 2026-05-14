import { motion } from "framer-motion";
import heroAerial from "@/assets/hero-aerial.jpg";
import villaSunset from "@/assets/villa-sunset.jpg";
import riverSunset from "@/assets/river-sunset.jpg";
import villaInterior from "@/assets/villa-interior.jpg";
import dining from "@/assets/dining.jpg";
import wildlife from "@/assets/wildlife.jpg";
import boatTour from "@/assets/boat-tour.jpg";
import villaTreehouse from "@/assets/villa-treehouse.jpg";
import villaOverwater from "@/assets/villa-overwater.jpg";
import villaGardenPool from "@/assets/villa-garden-pool.jpg";
import diningBengali from "@/assets/dining-bengali.jpg";
import diningBbq from "@/assets/dining-bbq.jpg";
import bonfire from "@/assets/gallery-bonfire.jpg";
import pugmark from "@/assets/gallery-pugmark.jpg";
import deer from "@/assets/gallery-deer.jpg";
import spa from "@/assets/service-spa.jpg";
import yoga from "@/assets/service-yoga.jpg";
import boatSafari from "@/assets/service-boat-safari.jpg";
import resortAerialRiver from "@/assets/resort-aerial-river.jpg";
import cottageDeckSunset from "@/assets/cottage-deck-sunset.jpg";

const imgs = [
  { src: resortAerialRiver, span: "md:col-span-2 md:row-span-2", alt: "Aerial view of Nikunjo Valley cottages along the river" },
  { src: cottageDeckSunset, span: "md:row-span-2", alt: "Wooden cottage deck at golden hour" },
  { src: heroAerial, span: "md:col-span-2", alt: "Aerial view of Nikunjo Valley" },
  { src: villaInterior, span: "", alt: "Villa interior at dusk" },
  { src: riverSunset, span: "", alt: "River sunset" },
  { src: villaTreehouse, span: "md:col-span-2", alt: "Canopy treehouse villa" },
  { src: wildlife, span: "", alt: "Sundarban wildlife" },
  { src: boatTour, span: "", alt: "Country boat tour" },
  { src: dining, span: "md:col-span-2", alt: "Lantern-lit riverside dining" },
  { src: villaOverwater, span: "md:row-span-2", alt: "Overwater river villa" },
  { src: pugmark, span: "", alt: "Tiger pugmark in mud" },
  { src: bonfire, span: "", alt: "Bonfire on the riverbank" },
  { src: villaSunset, span: "md:col-span-2", alt: "Cottage at sunset" },
  { src: spa, span: "", alt: "Forest spa pavilion" },
  { src: deer, span: "md:col-span-2", alt: "Spotted deer at dawn" },
  { src: villaGardenPool, span: "md:col-span-2", alt: "Garden pool villa" },
  { src: diningBengali, span: "", alt: "Hilsa in mustard, plated" },
  { src: yoga, span: "", alt: "Sunrise yoga deck" },
  { src: boatSafari, span: "md:col-span-2", alt: "Naturalist boat safari" },
  { src: diningBbq, span: "", alt: "Open-fire riverside BBQ" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-32 md:py-40 px-6 lg:px-16 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow text-forest mb-6">— Visual Diary</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-mangrove max-w-2xl">
              The forest, the river,
              <span className="italic text-forest"> the long quiet hour.</span>
            </h2>
          </div>
          <p className="text-mangrove/70 max-w-xs font-light">
            A growing visual diary of Nikunjo Valley — captured by guests and
            our resident photographer.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[240px] gap-3 md:gap-4">
          {imgs.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 8) * 0.05 }}
              className={`relative overflow-hidden bg-mist group ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-mangrove/0 group-hover:bg-mangrove/20 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
