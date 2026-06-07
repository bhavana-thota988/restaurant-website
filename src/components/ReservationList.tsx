"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, X, CheckCircle, XCircle } from "lucide-react";

type Reservation = {
  id: string;
  date: string;
  time: string;
  guests: number;
  specialNote: string | null;
  status: "CONFIRMED" | "CANCELLED";
};

export function ReservationList() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const fetchReservations = useCallback(async () => {
    const res = await fetch("/api/reservations");
    if (res.ok) {
      const data = await res.json();
      setReservations(data.reservations);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  async function handleCancel(id: string) {
    if (!confirm("Are you sure you want to cancel this reservation?")) return;

    setCancellingId(id);
    const res = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
    setCancellingId(null);

    if (res.ok) {
      fetchReservations();
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  if (reservations.length === 0) {
    return (
      <p className="py-8 text-center text-cream/50">
        You have no reservations yet. Book your first table above.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {reservations.map((r, i) => (
          <motion.div
            key={r.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: i * 0.05 }}
            className={`border p-6 ${
              r.status === "CANCELLED"
                ? "border-red-500/20 bg-red-500/5 opacity-60"
                : "border-gold/10 bg-charcoal-light/50"
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {r.status === "CONFIRMED" ? (
                    <CheckCircle size={16} className="text-green-400" />
                  ) : (
                    <XCircle size={16} className="text-red-400" />
                  )}
                  <span
                    className={`text-xs tracking-widest uppercase ${
                      r.status === "CONFIRMED"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-cream/70">
                  <span className="flex items-center gap-2">
                    <Calendar size={14} className="text-gold" />
                    {new Date(r.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={14} className="text-gold" />
                    {r.time}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users size={14} className="text-gold" />
                    {r.guests} guests
                  </span>
                </div>
                {r.specialNote && (
                  <p className="text-xs text-cream/40 italic">
                    &ldquo;{r.specialNote}&rdquo;
                  </p>
                )}
              </div>

              {r.status === "CONFIRMED" && (
                <button
                  onClick={() => handleCancel(r.id)}
                  disabled={cancellingId === r.id}
                  className="flex items-center gap-2 border border-red-500/30 px-4 py-2 text-xs tracking-widest text-red-300 uppercase transition-colors hover:bg-red-500/10 disabled:opacity-50"
                >
                  <X size={14} />
                  {cancellingId === r.id ? "Cancelling..." : "Cancel"}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
