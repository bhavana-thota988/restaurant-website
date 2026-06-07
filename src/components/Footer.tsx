import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-charcoal-light">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 lg:px-8">
        <div>
          <h3 className="font-display text-2xl tracking-[0.15em] text-gold">
            LUMIÈRE
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-cream/50">
            Contemporary French cuisine in an intimate setting. Every dish tells
            a story of seasonal ingredients and timeless technique.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-medium tracking-widest text-gold uppercase">
            Quick Links
          </h4>
          <div className="flex flex-col gap-2">
            {["Menu", "About", "Reservations", "Contact"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-sm text-cream/50 transition-colors hover:text-gold"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-medium tracking-widest text-gold uppercase">
            Visit Us
          </h4>
          <ul className="space-y-3 text-sm text-cream/50">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              142 Madison Avenue, New York, NY 10016
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-gold" />
              (212) 555-0147
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-gold" />
              reservations@lumierebistro.com
            </li>
            <li className="flex items-center gap-3">
              <Clock size={16} className="shrink-0 text-gold" />
              Tue–Sun: 5 PM – 11 PM
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/10 px-6 py-6 text-center text-xs text-cream/30">
        © {new Date().getFullYear()} Lumière Bistro. Crafted with passion.
      </div>
    </footer>
  );
}
