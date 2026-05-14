import { motion } from "framer-motion";
import dining from "@/assets/dining.jpg";
import diningBengali from "@/assets/dining-bengali.jpg";
import diningBbq from "@/assets/dining-bbq.jpg";

const menus = [
  {
    name: "Hilsa in Mustard",
    course: "Signature · Bengali Heritage",
    note: "Padma river hilsa, slow-steamed in mustard and green chilli, served on banana leaf.",
    price: "৳1,650",
  },
  {
    name: "Chingri Malai Curry",
    course: "Estuary catch",
    note: "Sundarban tiger prawns in a mellow coconut curry, with fragrant Gobindobhog rice.",
    price: "৳1,950",
  },
  {
    name: "Riverside Mixed Grill",
    course: "Open-fire BBQ",
    note: "Tandoori prawns, chicken tikka, river fish steaks — finished tableside on the deck.",
    price: "৳2,450",
  },
  {
    name: "Kosha Mangsho",
    course: "Slow-cooked classic",
    note: "Mutton braised for six hours in onion, ghee and warm Bengali spices, with luchi.",
    price: "৳1,850",
  },
  {
    name: "Daab Chingri",
    course: "Tender coconut",
    note: "Prawns steamed inside a young coconut with mustard paste — a Khulna specialty.",
    price: "৳1,750",
  },
  {
    name: "Mishti Doi & Pithe",
    course: "Sweet finish",
    note: "Jaggery-set yoghurt and warm winter pithe, plated with dried fig and rose.",
    price: "৳650",
  },
];

const venues = [
  { t: "Riverside BBQ", s: "Nightly · 7 pm" },
  { t: "Bengali Heritage Menu", s: "Locally sourced" },
  { t: "Sunrise Breakfast Deck", s: "Open from 6 am" },
  { t: "Lantern Library Bar", s: "Until midnight" },
  { t: "Private Dining Pavilion", s: "Upon request" },
  { t: "Boat-side Picnic", s: "On forest trips" },
];

export function Dining() {
  return (
    <>
      <section
        id="dining"
        className="relative py-32 md:py-40 px-6 lg:px-16 bg-wood/95 text-cream overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 order-2 md:order-1"
          >
            <p className="eyebrow text-sand mb-6">— Dining</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
              Riverside dining,
              <span className="italic text-sand"> by lantern light.</span>
            </h2>
            <p className="mt-8 text-cream/80 text-lg leading-relaxed max-w-xl font-light">
              From slow-cooked Bengali classics to fresh seafood plucked from
              the estuary that morning, every plate is a quiet celebration of
              place.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8 max-w-md">
              {venues.map((d) => (
                <div key={d.t}>
                  <div className="font-display text-xl">{d.t}</div>
                  <div className="eyebrow text-cream/60 mt-1">{d.s}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 order-1 md:order-2"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={dining}
                alt="Riverside dining"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-28 md:py-36 px-6 lg:px-16 bg-cream text-mangrove">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow text-forest mb-6">— A Taste of the Menu</p>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.05] max-w-2xl">
                Six signature plates,
                <span className="italic text-forest"> from river to table.</span>
              </h2>
            </div>
            <p className="text-mangrove/70 max-w-sm font-light">
              Menus rotate daily with what the river and our farms bring in.
              Vegetarian and halal options always available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
            {menus.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="border-b border-mangrove/15 pb-6"
              >
                <div className="flex justify-between items-baseline gap-4">
                  <h3 className="font-display text-2xl">{m.name}</h3>
                  <div className="font-display text-xl text-forest shrink-0">
                    {m.price}
                  </div>
                </div>
                <p className="eyebrow text-forest mt-2">{m.course}</p>
                <p className="mt-3 text-mangrove/75 leading-relaxed font-light">
                  {m.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Two image strip */}
      <section className="grid md:grid-cols-2">
        <div className="aspect-[4/3] md:aspect-auto md:h-[480px] overflow-hidden">
          <img
            src={diningBengali}
            alt="Bengali plated dish by candlelight"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-[4/3] md:aspect-auto md:h-[480px] overflow-hidden">
          <img
            src={diningBbq}
            alt="Riverside outdoor BBQ"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
