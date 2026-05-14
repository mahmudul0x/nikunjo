import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, ArrowLeft } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Panorama360 } from "@/components/site/Panorama360";
import { getRoom, rooms } from "@/data/rooms";
import { fmtBDT } from "@/lib/availability";

export const Route = createFileRoute("/rooms/$slug")({
  loader: ({ params }) => {
    const room = getRoom(params.slug);
    if (!room) throw notFound();
    return room;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.name} | Nikunjo Valley` },
            { name: "description", content: loaderData.description },
            { property: "og:title", content: `${loaderData.name} — Nikunjo Valley` },
            { property: "og:description", content: loaderData.tagline },
            { property: "og:image", content: loaderData.hero },
          ],
        }
      : {},
  component: RoomDetail,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-cream text-mangrove">
      <div className="text-center">
        <h1 className="font-display text-5xl">Villa not found</h1>
        <Link to="/rooms" className="eyebrow text-forest mt-6 inline-block">
          ← All villas
        </Link>
      </div>
    </div>
  ),
});

function RoomDetail() {
  const room = Route.useLoaderData() as import("@/data/rooms").Room;
  const [active, setActive] = useState(0);

  return (
    <main className="bg-cream text-mangrove">
      <Nav />

      <section className="pt-32 pb-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 eyebrow text-forest hover:text-mangrove"
          >
            <ArrowLeft size={14} /> All villas
          </Link>

          <div className="mt-8 grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-8">
              <p className="eyebrow text-forest mb-4">Mangrove Villa</p>
              <h1 className="font-display text-5xl md:text-7xl leading-[1.02]">
                {room.name}
              </h1>
              <p className="mt-4 italic text-forest text-xl">{room.tagline}</p>
            </div>
            <div className="md:col-span-4 text-right">
              <div className="font-display text-5xl text-mangrove">
                {fmtBDT(room.price)}
              </div>
              <div className="eyebrow text-mangrove/60 mt-1">per night, from</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive gallery */}
      <section className="px-6 lg:px-16 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="aspect-[16/9] overflow-hidden bg-mist mb-3">
            <motion.img
              key={active}
              src={room.gallery[active]}
              alt={room.name}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {room.gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`aspect-[4/3] overflow-hidden bg-mist border-2 transition-all ${
                  active === i ? "border-forest" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={g} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video + 360 */}
      <section className="px-6 lg:px-16 pb-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          <div>
            <p className="eyebrow text-forest mb-4">Room Walkthrough</p>
            <div className="aspect-video bg-mangrove overflow-hidden">
              <video
                src={room.videoSrc}
                poster={room.videoPoster}
                controls
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="eyebrow text-forest mb-4">360° Preview · Drag to look around</p>
            <div className="aspect-video">
              <Panorama360 image={room.panorama} className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Amenities + price card */}
      <section className="px-6 lg:px-16 pb-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-forest mb-4">— About this villa</p>
            <p className="text-mangrove/80 text-lg leading-relaxed max-w-2xl">
              {room.description}
            </p>

            <h3 className="font-display text-3xl mt-12 mb-6">Amenities</h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {room.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3 text-mangrove/80">
                  <Check size={16} className="text-forest shrink-0" /> {a}
                </li>
              ))}
            </ul>
          </div>

          <aside className="md:col-span-5">
            <div className="bg-mangrove text-cream p-8 md:sticky md:top-32">
              <p className="eyebrow text-sand mb-4">Reserve {room.name}</p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl text-sand">
                  {fmtBDT(room.price)}
                </span>
                <span className="eyebrow text-cream/60">/ night</span>
              </div>
              <ul className="mt-6 space-y-2 text-cream/80 text-sm">
                <li>Sleeps up to {room.sleeps}</li>
                <li>Villa size {room.size}</li>
                <li>Breakfast included</li>
                <li>Free cancellation up to 7 days</li>
              </ul>
              <Link
                to="/contact"
                search={{ room: room.slug }}
                className="mt-8 block text-center bg-sand text-mangrove py-4 eyebrow hover:bg-cream transition-colors"
              >
                Book This Villa
              </Link>
              <a
                href={`https://wa.me/8801794661818?text=${encodeURIComponent(
                  `Hello, I'd like to enquire about the ${room.name}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-center border border-cream/30 text-cream py-4 eyebrow hover:bg-cream/10 transition-colors"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Other villas */}
      <section className="bg-mangrove text-cream py-20 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow text-sand mb-6">— Other Villas</p>
          <div className="grid md:grid-cols-2 gap-6">
            {rooms
              .filter((r) => r.slug !== room.slug)
              .map((r) => (
                <Link
                  key={r.slug}
                  to="/rooms/$slug"
                  params={{ slug: r.slug }}
                  className="group flex gap-4 items-center"
                >
                  <div className="w-32 h-24 overflow-hidden shrink-0">
                    <img
                      src={r.hero}
                      alt={r.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <div className="font-display text-2xl group-hover:text-sand transition-colors">
                      {r.name}
                    </div>
                    <div className="eyebrow text-cream/60 mt-1">
                      {fmtBDT(r.price)} / night
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </main>
  );
}
