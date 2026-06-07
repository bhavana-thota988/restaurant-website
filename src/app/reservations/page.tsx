"use client";

import { useEffect, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ReservationForm } from "@/components/ReservationForm";
import { ReservationList } from "@/components/ReservationList";
import Link from "next/link";

export default function ReservationsPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setAuthenticated(!!d.user))
      .catch(() => setAuthenticated(false));
  }, []);

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20 pb-16">
        <AnimatedSection className="mx-auto max-w-md px-6 text-center">
          <p className="section-subtitle">Reservations</p>
          <h1 className="font-display text-4xl text-cream">Book a Table</h1>
          <div className="gold-line" />
          <p className="mt-6 text-cream/50">
            Please sign in to reserve a table. New guests must register and
            verify their email first.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login?redirect=/reservations"
              className="btn-primary"
            >
              Sign In
            </Link>
            <Link href="/register" className="btn-outline">
              Create Account
            </Link>
          </div>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <p className="section-subtitle">Dining</p>
          <h1 className="section-title">Table Reservations</h1>
          <div className="gold-line" />
          <p className="mx-auto mt-6 max-w-xl text-cream/50">
            Select your preferred date and time. We look forward to welcoming you
            to Lumière Bistro.
          </p>
        </AnimatedSection>

        <div className="mt-12 border border-gold/10 bg-charcoal-light/50 p-8">
          <h2 className="mb-6 font-display text-xl text-gold">
            New Reservation
          </h2>
          <ReservationForm
            onSuccess={() => setRefreshKey((k) => k + 1)}
          />
        </div>

        <div className="mt-16">
          <AnimatedSection>
            <h2 className="mb-6 font-display text-xl text-gold">
              Your Reservations
            </h2>
          </AnimatedSection>
          <ReservationList key={refreshKey} />
        </div>
      </div>
    </div>
  );
}
