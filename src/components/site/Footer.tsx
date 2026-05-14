import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const cols = [
  { label: "Villas", to: "/rooms" },
  { label: "Services", to: "/services" },
  { label: "Sundarban", to: "/experience" },
  { label: "Virtual Tour", to: "/tour" },
  { label: "Dining", to: "/dining" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export function Footer() {
  return (
    <footer className="bg-mangrove text-cream pt-24 pb-10 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 pb-16 border-b border-cream/15">
        <div className="md:col-span-4">
          <div className="mb-6">
            <img
              src={logo}
              alt="Nikunjo Valley · Mangrove Resort Sundarban"
              className="h-20 md:h-24 w-auto object-contain"
              style={{ filter: "brightness(0) invert(0.96) sepia(0.18) saturate(0.6) hue-rotate(5deg)" }}
            />
          </div>
          <p className="text-cream/70 max-w-sm leading-relaxed">
            A haven of peace and beauty amidst secluded nature — where the
            Sundarbans meet the river, and luxury is measured in stillness.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="eyebrow text-sand mb-4">Explore</p>
          {cols.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="block text-cream/80 hover:text-sand transition-colors"
            >
              {c.label}
            </Link>
          ))}
        </div>

        <div className="md:col-span-3 space-y-5">
          <p className="eyebrow text-sand">Visit Us</p>
          <div className="flex items-start gap-3 text-cream/80">
            <MapPin size={16} className="mt-1 text-sand shrink-0" />
            <span>Kailashgonj, Dacope, Khulna 9272, Bangladesh</span>
          </div>
          <a href="tel:01794661818" className="flex items-center gap-3 text-cream/80 hover:text-sand">
            <Phone size={16} className="text-sand" />
            <span>01794-661818</span>
          </a>
          <a href="mailto:nikunjovalley@gmail.com" className="flex items-center gap-3 text-cream/80 hover:text-sand">
            <Mail size={16} className="text-sand" />
            <span>nikunjovalley@gmail.com</span>
          </a>
        </div>

        <div className="md:col-span-2 space-y-5">
          <p className="eyebrow text-sand">Follow</p>
          <div className="flex gap-3">
            {[Instagram, Facebook].map((I, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-cream/30 flex items-center justify-center hover:bg-sand hover:text-mangrove hover:border-sand transition-all"
              >
                <I size={16} />
              </a>
            ))}
          </div>
          <a
            href="https://wa.me/8801794661818"
            target="_blank"
            rel="noreferrer"
            className="inline-block eyebrow text-sand hover:text-cream"
          >
            WhatsApp Booking →
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/50">
        <p>© 2026 Nikunjo Valley · Mangrove Resort</p>
        <p>Crafted with care, on the edge of the Sundarbans.</p>
      </div>
    </footer>
  );
}
