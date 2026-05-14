import { motion } from "framer-motion";
import villaInterior from "@/assets/villa-interior.jpg";

export function Story() {
  return (
    <section className="relative py-32 md:py-40 px-6 lg:px-16 bg-cream overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-mist/40 blur-3xl" />
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 relative"
        >
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={villaInterior}
              alt="Wooden villa interior with mangrove view"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 glass bg-mangrove/80 text-cream p-6 max-w-[200px]">
            <div className="font-display text-4xl">2024</div>
            <div className="eyebrow text-cream/70 mt-1">Est. on the river</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <p className="eyebrow text-forest mb-6">— Our Philosophy</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-mangrove">
            A haven of peace and beauty
            <span className="italic text-forest"> amidst secluded nature.</span>
          </h2>
          <p className="mt-8 text-mangrove/70 text-lg leading-relaxed max-w-xl font-light">
            Tucked into the living edge of the Sundarbans, Nikunjo Valley was built by hand
            from local timber and quiet intention. Every cottage opens to river, every path
            leads back to forest. Here, luxury is measured in birdsong, golden light, and
            the long, slow exhale of being far from everything.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg">
            {[
              { v: "12", l: "Wooden villas" },
              { v: "8 km", l: "Of riverbank" },
              { v: "100%", l: "Eco built" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-forest">{s.v}</div>
                <div className="eyebrow text-mangrove/60 mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
