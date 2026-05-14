import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Panorama360 } from "@/components/site/Panorama360";
import { AmbientSound } from "@/components/site/AmbientSound";
import heroAerial from "@/assets/hero-aerial.jpg";
import panoMangrove from "@/assets/pano-mangrove-canopy.jpg";
import panoRiver from "@/assets/pano-river-sunset.jpg";
import panoJetty from "@/assets/pano-jetty-resort.jpg";

const scenes = [
  {
    label: "Mangrove Canopy",
    img: panoMangrove,
    pano: panoMangrove,
  },
  {
    label: "River at Sunset",
    img: panoRiver,
    pano: panoRiver,
  },
  {
    label: "Resort Jetty at Dusk",
    img: panoJetty,
    pano: panoJetty,
  },
];

export const Route = createFileRoute("/tour")({
  head: () => ({
    meta: [
      { title: "Virtual Tour | Nikunjo Valley Mangrove Resort" },
      {
        name: "description",
        content:
          "Step inside Nikunjo Valley with a cinematic 360° virtual tour and ambient forest soundscape — explore the resort before you arrive.",
      },
      { property: "og:title", content: "Virtual Tour — Nikunjo Valley" },
      {
        property: "og:description",
        content: "Cinematic 360° walkthrough of our Sundarban mangrove resort.",
      },
      { property: "og:image", content: heroAerial },
    ],
  }),
  component: TourPage,
});

function TourPage() {
  const [scene, setScene] = useState(0);

  return (
    <main className="bg-mangrove text-cream">
      <Nav />

      {/* Cinematic hero video */}
      <section className="relative h-[100svh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={heroAerial}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-aerial-view-of-a-forest-1572/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-mangrove/40 via-mangrove/20 to-mangrove" />

        <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-6 lg:px-16 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <p className="eyebrow text-sand mb-6">— Virtual Resort Tour</p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] max-w-4xl">
              A cinematic walk through
              <span className="italic text-sand"> Nikunjo Valley.</span>
            </h1>
            <p className="mt-8 text-cream/80 max-w-xl text-lg font-light">
              Drag to look around. Switch scenes below. Press the forest sound
              button bottom-left to bring the Sundarbans into your room.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 360 viewer */}
      <section className="py-24 md:py-32 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow text-sand mb-6">— 360° Scenes</p>
          <h2 className="font-display text-4xl md:text-5xl mb-12 max-w-2xl">
            Explore three corners of the resort,
            <span className="italic text-sand"> in immersive 360°.</span>
          </h2>

          <div className="aspect-video bg-mangrove/60 mb-4 overflow-hidden">
            <Panorama360 image={scenes[scene].pano} className="w-full h-full" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {scenes.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setScene(i)}
                className={`relative aspect-[16/9] overflow-hidden border-2 transition-all ${
                  scene === i ? "border-sand" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-mangrove/50" />
                <div className="absolute bottom-3 left-3 eyebrow text-cream text-[0.6rem]">
                  0{i + 1} · {s.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
      <AmbientSound />
    </main>
  );
}
