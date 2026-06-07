import { AnimatedSection } from "@/components/AnimatedSection";
import Link from "next/link";

const team = [
  {
    name: "Chef Laurent Dubois",
    role: "Executive Chef",
    bio: "Trained in Lyon and Paris, Chef Laurent brings 20 years of Michelin-starred experience to Lumière.",
  },
  {
    name: "Isabelle Moreau",
    role: "Head Sommelier",
    bio: "Certified Master Sommelier with an encyclopedic knowledge of Old and New World wines.",
  },
  {
    name: "Marcus Reid",
    role: "Pastry Chef",
    bio: "Award-winning pâtissier known for desserts that are as beautiful as they are delicious.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <p className="section-subtitle">Our Story</p>
          <h1 className="section-title">About Lumière</h1>
          <div className="gold-line" />
        </AnimatedSection>

        <div className="mt-16 grid items-start gap-16 lg:grid-cols-2">
          <AnimatedSection>
            <h2 className="font-display text-3xl text-gold">A Passion for Food</h2>
            <p className="mt-6 leading-relaxed text-cream/60">
              Founded in 2010, Lumière Bistro began as a dream shared between
              friends who believed that great food should be an experience — not
              just a meal. Named after the French word for &ldquo;light,&rdquo; our
              restaurant illuminates the beauty of seasonal, locally sourced
              ingredients through the lens of classical French technique.
            </p>
            <p className="mt-4 leading-relaxed text-cream/60">
              Every dish on our menu tells a story: of the farmer who grew the
              vegetables, the fisherman who caught the sea bass at dawn, and the
              artisans who craft our bread and cheese. We believe in honoring
              these stories with care, creativity, and respect.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-3xl text-gold">Our Philosophy</h2>
            <ul className="mt-6 space-y-4">
              {[
                "Source ingredients from local farms within 100 miles",
                "Change our menu seasonally to reflect peak freshness",
                "Train our team in both tradition and innovation",
                "Create an atmosphere of warmth and understated luxury",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-cream/60"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>

        <AnimatedSection className="mt-24 text-center">
          <p className="section-subtitle">The Team</p>
          <h2 className="section-title">Meet Our Chefs</h2>
          <div className="gold-line" />
        </AnimatedSection>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.15}>
              <div className="border border-gold/10 p-8 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-charcoal-light">
                  <span className="font-display text-2xl text-gold">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-display text-xl text-cream">{member.name}</h3>
                <p className="mt-1 text-xs tracking-widest text-gold uppercase">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-cream/50">
                  {member.bio}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-24 text-center">
          <Link href="/reservations" className="btn-primary">
            Dine With Us
          </Link>
        </AnimatedSection>
      </div>
    </div>
  );
}
