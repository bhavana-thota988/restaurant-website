"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <p className="section-subtitle">Get in Touch</p>
          <h1 className="section-title">Contact Us</h1>
          <div className="gold-line" />
        </AnimatedSection>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <AnimatedSection>
            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  title: "Address",
                  text: "142 Madison Avenue\nNew York, NY 10016",
                },
                {
                  icon: Phone,
                  title: "Phone",
                  text: "(212) 555-0147",
                },
                {
                  icon: Mail,
                  title: "Email",
                  text: "reservations@lumierebistro.com",
                },
                {
                  icon: Clock,
                  title: "Hours",
                  text: "Tuesday – Sunday\n5:00 PM – 11:00 PM\nClosed Mondays",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <item.icon className="mt-1 shrink-0 text-gold" size={20} />
                  <div>
                    <h3 className="text-sm tracking-widest text-gold uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-1 whitespace-pre-line text-cream/60">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            {submitted ? (
              <div className="border border-green-500/30 bg-green-500/10 p-8 text-center">
                <p className="font-display text-xl text-green-300">
                  Thank you for reaching out!
                </p>
                <p className="mt-2 text-sm text-cream/50">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="label">
                    Name
                  </label>
                  <input id="name" required className="input" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="input"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="input resize-none"
                    placeholder="How can we help?"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
