import { MessageCircle } from "lucide-react";

export function FloatingCTA() {
  return (
    <a
      href="https://wa.me/8801794661818"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-forest text-cream shadow-2xl shadow-mangrove/40 flex items-center justify-center hover:bg-nature hover:scale-110 transition-all"
    >
      <MessageCircle size={22} />
      <span className="absolute inset-0 rounded-full bg-forest animate-ping opacity-20" />
    </a>
  );
}
