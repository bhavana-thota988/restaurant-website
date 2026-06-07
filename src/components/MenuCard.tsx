"use client";

import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menu";

export function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group border border-gold/10 bg-charcoal-light/50 p-6 transition-all duration-300 hover:border-gold/30 hover:bg-charcoal-light"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl text-cream transition-colors group-hover:text-gold">
            {item.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-cream/50">
            {item.description}
          </p>
        </div>
        <span className="shrink-0 font-display text-lg text-gold">
          ${item.price}
        </span>
      </div>
      {item.featured && (
        <span className="mt-3 inline-block text-[10px] tracking-widest text-gold/70 uppercase">
          Chef&apos;s Selection
        </span>
      )}
    </motion.article>
  );
}
