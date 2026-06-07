"use client";

import { useState } from "react";
import { MenuCard } from "@/components/MenuCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { menuItems } from "@/data/menu";
import { motion } from "framer-motion";

const categories = [
  { key: "all", label: "All" },
  { key: "starters", label: "Starters" },
  { key: "mains", label: "Mains" },
  { key: "desserts", label: "Desserts" },
  { key: "drinks", label: "Drinks" },
] as const;

export default function MenuPage() {
  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <p className="section-subtitle">Culinary Artistry</p>
          <h1 className="section-title">Our Menu</h1>
          <div className="gold-line" />
          <p className="mx-auto mt-6 max-w-2xl text-cream/50">
            Seasonal ingredients, classical techniques, and a touch of modern
            innovation. Our menu changes with the harvest.
          </p>
        </AnimatedSection>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`relative px-6 py-2 text-xs tracking-widest uppercase transition-colors ${
                active === cat.key ? "text-charcoal" : "text-cream/60 hover:text-gold"
              }`}
            >
              {active === cat.key && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-gold"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {filtered.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
