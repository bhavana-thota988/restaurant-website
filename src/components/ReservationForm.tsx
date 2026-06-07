"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { timeSlots } from "@/data/menu";
import { FadeIn } from "./AnimatedSection";

export function ReservationForm({ onSuccess }: { onSuccess?: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const form = new FormData(e.currentTarget);
    const data = {
      date: form.get("date") as string,
      time: form.get("time") as string,
      guests: Number(form.get("guests")),
      specialNote: (form.get("specialNote") as string) || undefined,
    };

    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setLoading(false);

    if (!res.ok) {
      if (res.status === 401) {
        router.push("/login?redirect=/reservations");
        return;
      }
      setError(result.error || "Failed to create reservation");
      return;
    }

    setSuccess(result.message);
    (e.target as HTMLFormElement).reset();
    onSuccess?.();
  }

  return (
    <FadeIn>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
            {success}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="date" className="label">
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              min={minDate}
              required
              className="input"
            />
          </div>
          <div>
            <label htmlFor="time" className="label">
              Time
            </label>
            <select id="time" name="time" required className="input">
              <option value="">Select a time</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="guests" className="label">
            Number of Guests
          </label>
          <select id="guests" name="guests" required className="input">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="specialNote" className="label">
            Special Requests (optional)
          </label>
          <textarea
            id="specialNote"
            name="specialNote"
            rows={3}
            placeholder="Allergies, celebrations, seating preferences..."
            className="input resize-none"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Reserving..." : "Confirm Reservation"}
        </button>
      </form>
    </FadeIn>
  );
}
