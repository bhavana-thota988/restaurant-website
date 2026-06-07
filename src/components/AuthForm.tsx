"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FadeIn } from "./AnimatedSection";

type AuthFormProps = {
  mode: "login" | "register";
  redirect?: string;
};

export function AuthForm({ mode, redirect }: AuthFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [devLink, setDevLink] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    setDevLink("");
    setNeedsVerification(false);

    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setLoading(false);

    if (!res.ok) {
      if (result.needsVerification) {
        setNeedsVerification(true);
        setEmail(result.email);
      }
      setError(result.error || "Something went wrong");
      return;
    }

    if (mode === "register") {
      setSuccess(result.message);
      if (result.devVerificationLink) {
        setDevLink(result.devVerificationLink);
      }
      return;
    }

    router.push(redirect || "/reservations");
    router.refresh();
  }

  async function resendVerification() {
    setLoading(true);
    const res = await fetch("/api/auth/resend-verification", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const result = await res.json();
    setLoading(false);

    if (res.ok) {
      setSuccess(result.message);
      if (result.devVerificationLink) {
        setDevLink(result.devVerificationLink);
      }
      setNeedsVerification(false);
      setError("");
    } else {
      setError(result.error);
    }
  }

  return (
    <FadeIn>
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
            {needsVerification && (
              <button
                type="button"
                onClick={resendVerification}
                className="mt-2 block text-gold underline hover:no-underline"
              >
                Resend verification email
              </button>
            )}
          </div>
        )}
        {success && (
          <div className="rounded border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
            {success}
            {devLink && (
              <a
                href={devLink}
                className="mt-2 block break-all text-gold underline hover:no-underline"
              >
                Click here to verify (dev mode)
              </a>
            )}
          </div>
        )}

        {mode === "register" && (
          <div>
            <label htmlFor="name" className="label">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="input"
              placeholder="Jane Doe"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="label">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="input"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="label">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="input"
            placeholder={
              mode === "register"
                ? "Min 8 chars, 1 uppercase, 1 number"
                : "Enter your password"
            }
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading
            ? "Please wait..."
            : mode === "login"
              ? "Sign In"
              : "Create Account"}
        </button>

        <p className="text-center text-sm text-cream/50">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-gold hover:underline">
                Register
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="text-gold hover:underline">
                Sign in
              </Link>
            </>
          )}
        </p>
      </form>
    </FadeIn>
  );
}
