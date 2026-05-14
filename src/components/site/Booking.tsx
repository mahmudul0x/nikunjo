import { useEffect, useState } from "react";
import { useSearch } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Loader2, Check, X } from "lucide-react";
import riverSunset from "@/assets/river-sunset.jpg";
import { rooms } from "@/data/rooms";
import { checkAvailability, fmtBDT, type AvailabilityResult } from "@/lib/availability";

export function Booking() {
  // Optional: read ?room= when used inside /contact
  let preset: string | undefined;
  try {
    const search = useSearch({ strict: false }) as { room?: string };
    preset = search.room;
  } catch {
    preset = undefined;
  }

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    checkin: "",
    checkout: "",
    guests: "2",
    room: preset && rooms.find((r) => r.slug === preset)?.slug ? preset : rooms[0].slug,
  });
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  useEffect(() => {
    if (preset && rooms.find((r) => r.slug === preset)) {
      setForm((f) => ({ ...f, room: preset! }));
    }
  }, [preset]);

  const upd = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value });
    setResult(null);
  };

  const onCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setResult(null);
    setTimeout(() => {
      setResult(checkAvailability(form.room, form.checkin, form.checkout, Number(form.guests)));
      setChecking(false);
    }, 650);
  };

  const room = rooms.find((r) => r.slug === form.room)!;

  const whatsAppHref = (() => {
    if (!result || !result.available) return "https://wa.me/8801794661818";
    const msg = [
      `Hello Nikunjo Valley, I'd like to confirm a reservation:`,
      `• Villa: ${room.name}`,
      `• Check-in: ${form.checkin}`,
      `• Check-out: ${form.checkout} (${result.nights} nights)`,
      `• Guests: ${form.guests}`,
      `• Estimated total: ${fmtBDT(result.total)} (incl. taxes)`,
      form.name && `• Name: ${form.name}`,
      form.phone && `• Phone: ${form.phone}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/8801794661818?text=${encodeURIComponent(msg)}`;
  })();

  return (
    <section id="book" className="relative py-32 md:py-40 px-6 lg:px-16 overflow-hidden">
      <div className="absolute inset-0">
        <img src={riverSunset} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-mangrove/85" />
      </div>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-start text-cream">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-5 lg:sticky lg:top-32"
        >
          <p className="eyebrow text-sand mb-6">— Reserve Your Escape</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            Begin the
            <span className="italic text-sand"> quiet journey.</span>
          </h2>
          <p className="mt-6 text-cream/75 max-w-md">
            Choose your villa and dates. We'll check live availability, calculate
            your total, then confirm via WhatsApp in minutes.
          </p>
        </motion.div>

        <motion.form
          onSubmit={onCheck}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
          className="lg:col-span-7 glass bg-cream/8 p-8 md:p-10 grid grid-cols-2 gap-5"
        >
          <label className="col-span-2">
            <span className="eyebrow text-cream/70 block mb-2">Villa</span>
            <select
              value={form.room}
              onChange={upd("room")}
              className="w-full bg-mangrove/40 border-b border-cream/30 py-2 text-cream focus:outline-none"
            >
              {rooms.map((r) => (
                <option key={r.slug} value={r.slug} className="text-mangrove">
                  {r.name} — {fmtBDT(r.price)} / night
                </option>
              ))}
            </select>
          </label>

          {[
            { k: "name", l: "Full name", t: "text", c: "col-span-2" },
            { k: "phone", l: "Phone", t: "tel", c: "" },
            { k: "email", l: "Email", t: "email", c: "" },
            { k: "checkin", l: "Check-in", t: "date", c: "" },
            { k: "checkout", l: "Check-out", t: "date", c: "" },
          ].map((f) => (
            <label key={f.k} className={`block ${f.c}`}>
              <span className="eyebrow text-cream/70 block mb-2">{f.l}</span>
              <input
                type={f.t}
                value={(form as Record<string, string>)[f.k]}
                onChange={upd(f.k)}
                className="w-full bg-transparent border-b border-cream/30 focus:border-sand py-2 text-cream placeholder:text-cream/40 focus:outline-none transition-colors"
              />
            </label>
          ))}
          <label>
            <span className="eyebrow text-cream/70 block mb-2">Guests</span>
            <select
              value={form.guests}
              onChange={upd("guests")}
              className="w-full bg-mangrove/40 border-b border-cream/30 py-2 text-cream focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} className="text-mangrove">
                  {n}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            disabled={checking}
            className="col-span-2 mt-2 bg-sand text-mangrove py-4 eyebrow hover:bg-cream transition-colors flex items-center justify-center gap-3 disabled:opacity-60"
          >
            {checking ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Checking availability…
              </>
            ) : (
              <>Check Availability & Price</>
            )}
          </button>

          {result && (
            <div className="col-span-2 mt-2">
              {result.available ? (
                <div className="border border-sand/40 bg-mangrove/40 p-6">
                  <div className="flex items-center gap-2 text-sand mb-4">
                    <Check size={16} /> <span className="eyebrow">Available</span>
                    <span className="ml-auto eyebrow text-cream/60">{result.seasonLabel}</span>
                  </div>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-cream/70">{fmtBDT(result.nightly)} × {result.nights} nights</dt>
                      <dd>{fmtBDT(result.subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-cream/70">Taxes & service (15%)</dt>
                      <dd>{fmtBDT(result.taxes)}</dd>
                    </div>
                    <div className="flex justify-between pt-3 mt-3 border-t border-cream/15 font-display text-2xl">
                      <dt>Total</dt>
                      <dd className="text-sand">{fmtBDT(result.total)}</dd>
                    </div>
                  </dl>
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 block text-center bg-sand text-mangrove py-4 eyebrow hover:bg-cream transition-colors"
                  >
                    Confirm via WhatsApp →
                  </a>
                </div>
              ) : (
                <div className="border border-cream/20 bg-mangrove/40 p-6">
                  <div className="flex items-center gap-2 text-sand mb-3">
                    <X size={16} /> <span className="eyebrow">Unavailable</span>
                  </div>
                  <p className="text-cream/85">{result.reason}</p>
                  {result.suggestion && (
                    <p className="text-cream/60 text-sm mt-2">{result.suggestion}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
