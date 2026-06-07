import Link from "next/link";
import { Hero } from "@/components/Hero";
import { AnimatedSection } from "@/components/AnimatedSection";
import { MenuCard } from "@/components/MenuCard";
import { menuItems } from "@/data/menu";
import { Star, Award, Leaf } from "lucide-react";

const featured = menuItems.filter((item) => item.featured).slice(0, 4);

const stats = [
  { icon: Star, label: "Michelin Recommended", value: "2024" },
  { icon: Award, label: "James Beard Nominee", value: "Chef Laurent" },
  { icon: Leaf, label: "Farm-to-Table", value: "100%" },
];

const testimonials = [
  {
    quote:
      "An extraordinary evening. Every course was a revelation — the duck confit alone is worth the visit.",
    author: "Sarah Mitchell",
    role: "Food Critic, NY Times",
  },
  {
    quote:
      "Lumière strikes the perfect balance between classic French technique and modern creativity.",
    author: "James Chen",
    role: "Guest",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="border-y border-gold/10 bg-charcoal-light py-16">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-3">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.15} className="text-center">
              <stat.icon className="mx-auto mb-3 text-gold" size={28} />
              <p className="font-display text-2xl text-cream">{stat.value}</p>
              <p className="mt-1 text-xs tracking-widest text-cream/50 uppercase">
                {stat.label}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <p className="section-subtitle">From Our Kitchen</p>
            <h2 className="section-title">Signature Dishes</h2>
            <div className="gold-line" />
          </AnimatedSection>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {featured.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center" delay={0.3}>
            <Link href="/menu" className="btn-outline">
              View Full Menu
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-charcoal-light py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <AnimatedSection>
              <p className="section-subtitle">The Experience</p>
              <h2 className="section-title">
                An Evening at <span className="text-gold">Lumière</span>
              </h2>
              <div className="gold-line !mx-0" />
              <p className="mt-6 leading-relaxed text-cream/60">
                Step into a world where candlelight dances on white linen, where
                the aroma of slow-reduced sauces fills the air, and where every
                detail — from the hand-selected wine list to the artisan bread
                service — is designed to make you feel truly cared for.
              </p>
              <p className="mt-4 leading-relaxed text-cream/60">
                Our open kitchen invites you to witness the artistry behind each
                plate, while our sommelier guides you through pairings that
                elevate every bite.
              </p>
              <Link href="/about" className="btn-primary mt-8 inline-block">
                Our Story
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "15+", label: "Years of Excellence" },
                  { num: "48", label: "Wine Selections" },
                  { num: "3", label: "Course Tasting Menu" },
                  { num: "42", label: "Seats" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border border-gold/10 p-6 text-center"
                  >
                    <p className="font-display text-3xl text-gold">{item.num}</p>
                    <p className="mt-2 text-xs tracking-wider text-cream/50 uppercase">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <p className="section-subtitle">Guest Reviews</p>
            <h2 className="section-title">What They Say</h2>
            <div className="gold-line" />
          </AnimatedSection>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.author} delay={i * 0.15}>
                <blockquote className="border border-gold/10 p-8">
                  <p className="font-display text-lg leading-relaxed text-cream/80 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6">
                    <p className="text-sm text-gold">{t.author}</p>
                    <p className="text-xs text-cream/40">{t.role}</p>
                  </footer>
                </blockquote>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gold/10 bg-charcoal-light py-24">
        <AnimatedSection className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-4xl text-cream md:text-5xl">
            Reserve Your Table Tonight
          </h2>
          <p className="mt-4 text-cream/50">
            Intimate seating. Exceptional cuisine. An unforgettable evening awaits.
          </p>
          <Link href="/reservations" className="btn-primary mt-8 inline-block">
            Book Now
          </Link>
        </AnimatedSection>
      </section>
    </>
  );
}
