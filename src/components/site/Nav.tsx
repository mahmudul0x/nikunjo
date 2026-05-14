import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { to: "/rooms", label: "Villas" },
  { to: "/services", label: "Services" },
  { to: "/experience", label: "Sundarban" },
  { to: "/tour", label: "Virtual Tour" },
  { to: "/dining", label: "Dining" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 bg-mangrove/85 backdrop-blur-xl border-b border-cream/10" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between">
        <Link to="/" className="flex items-center text-cream" aria-label="Nikunjo Valley — Home">
          <img
            src={logo}
            alt="Nikunjo Valley · Mangrove Resort Sundarban"
            className={`object-contain transition-all duration-500 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] ${
              scrolled ? "h-10 md:h-11" : "h-12 md:h-14"
            }`}
            style={{ filter: "brightness(0) invert(0.96) sepia(0.18) saturate(0.6) hue-rotate(5deg)" }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "text-sand" }}
              className="text-cream/80 hover:text-cream text-sm tracking-wide transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center px-5 py-2.5 text-xs tracking-[0.2em] uppercase border border-sand/70 text-sand hover:bg-sand hover:text-mangrove transition-all"
          >
            Reserve
          </Link>
          <button
            className="lg:hidden text-cream"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-mangrove/95 backdrop-blur-xl border-t border-cream/10">
          <div className="flex flex-col px-6 py-6 gap-5">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-cream/80 hover:text-cream"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
