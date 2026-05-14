import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import heroAerial from "@/assets/hero-aerial.jpg";
import villaSunset from "@/assets/villa-sunset.jpg";
import riverSunset from "@/assets/river-sunset.jpg";
import resortAerialRiver from "@/assets/resort-aerial-river.jpg";
import cottageDeckSunset from "@/assets/cottage-deck-sunset.jpg";

const slides = [
  {
    img: resortAerialRiver,
    eyebrow: "Slide 01 — Riverside Cottages",
    title: ["A Haven Of Peace", "Amidst Wild Nature"],
    sub: "Wooden cottages on the edge of the Sundarban mangroves",
    cta: { primary: "Book Your Stay", secondary: "Explore Resort" },
  },
  {
    img: cottageDeckSunset,
    eyebrow: "Slide 02 — Wooden Villas",
    title: ["Where Nature Meets", "Quiet Luxury"],
    sub: "Handcrafted teak cottages glowing in the golden hour",
    cta: { primary: "View Villas", secondary: "Watch Film" },
  },
  {
    img: heroAerial,
    eyebrow: "Slide 03 — Aerial Sundarban",
    title: ["Escape Into The Heart", "Of Sundarban"],
    sub: "Luxury · Nature · Peace · Beauty",
    cta: { primary: "Gallery", secondary: "Reserve Now" },
  },
  {
    img: villaSunset,
    eyebrow: "Slide 04 — River & Light",
    title: ["A Destination For", "Rest & Reflection"],
    sub: "Create beautiful memories beside the river",
    cta: { primary: "Reserve Now", secondary: "Virtual Tour" },
  },
  {
    img: riverSunset,
    eyebrow: "Slide 05 — Golden Hour",
    title: ["Sunsets That Stay", "With You Forever"],
    sub: "Where the river meets the mangrove sky",
    cta: { primary: "Book Your Stay", secondary: "Explore" },
  },
];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[i];

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-mangrove text-cream">
      {/* Slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slide.img}
            alt=""
            className="w-full h-full object-cover animate-ken-burns"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-mangrove/70 via-mangrove/30 to-mangrove/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-mangrove/60 via-transparent to-transparent" />

      {/* Floating leaves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, k) => (
          <span
            key={k}
            className="absolute top-0 text-sand/40 animate-leaf"
            style={{
              left: `${(k * 13) % 100}%`,
              animationDuration: `${14 + k * 2}s`,
              animationDelay: `${k * 1.4}s`,
              fontSize: `${10 + (k % 3) * 6}px`,
            }}
          >
            ❦
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center pt-40 md:pt-56 pb-10 px-6 lg:px-16 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto flex flex-col items-center"
          >
            <p className="eyebrow text-sand mb-6">{slide.eyebrow}</p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
              {slide.title[0]}
              <br />
              <span className="italic text-sand/95">{slide.title[1]}</span>
            </h1>
            <p className="mt-8 text-base md:text-lg text-cream/80 max-w-xl font-light tracking-wide mx-auto">
              {slide.sub}
            </p>

            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-sand text-mangrove px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-cream transition-all"
              >
                {slide.cta.primary}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/tour"
                className="inline-flex items-center gap-3 border border-cream/40 text-cream px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-cream/10 transition-all"
              >
                {slide.cta.secondary}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide indicator */}
        <div className="mt-16 flex items-center gap-6">
          {slides.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className="group flex items-center gap-3"
            >
              <span className="text-cream/60 text-xs tabular-nums">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span
                className={`block h-px transition-all duration-700 ${
                  i === k ? "w-16 bg-sand" : "w-8 bg-cream/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 right-6 lg:right-16 z-10 hidden md:flex flex-col items-center gap-3 text-cream/60">
        <span className="eyebrow text-[0.55rem] [writing-mode:vertical-rl] rotate-180">Scroll</span>
        <span className="block w-px h-12 bg-gradient-to-b from-cream/60 to-transparent animate-shimmer" />
      </div>
    </section>
  );
}
