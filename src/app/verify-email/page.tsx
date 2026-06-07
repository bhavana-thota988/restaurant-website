"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token provided.");
      return;
    }

    fetch(`/api/auth/verify-email?token=${token}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.message) {
          setStatus("success");
          setMessage(data.message);
        } else {
          setStatus("error");
          setMessage(data.error || "Verification failed");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Something went wrong. Please try again.");
      });
  }, [token]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="border border-gold/10 bg-charcoal-light/50 p-10 text-center"
    >
      {status === "loading" && (
        <>
          <Loader2 className="mx-auto animate-spin text-gold" size={48} />
          <p className="mt-6 text-cream/60">Verifying your email...</p>
        </>
      )}

      {status === "success" && (
        <>
          <CheckCircle className="mx-auto text-green-400" size={48} />
          <h2 className="mt-6 font-display text-2xl text-cream">
            Email Verified!
          </h2>
          <p className="mt-3 text-cream/60">{message}</p>
          <Link href="/login" className="btn-primary mt-8 inline-block">
            Sign In Now
          </Link>
        </>
      )}

      {status === "error" && (
        <>
          <XCircle className="mx-auto text-red-400" size={48} />
          <h2 className="mt-6 font-display text-2xl text-cream">
            Verification Failed
          </h2>
          <p className="mt-3 text-cream/60">{message}</p>
          <Link href="/register" className="btn-outline mt-8 inline-block">
            Register Again
          </Link>
        </>
      )}
    </motion.div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center pt-20 pb-16">
      <div className="mx-auto w-full max-w-md px-6">
        <div className="mb-8 text-center">
          <p className="section-subtitle">Account Setup</p>
          <h1 className="font-display text-4xl text-cream">Email Verification</h1>
          <div className="gold-line" />
        </div>

        <Suspense
          fallback={
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-gold" size={32} />
            </div>
          }
        >
          <VerifyEmailContent />
        </Suspense>
      </div>
    </div>
  );
}
