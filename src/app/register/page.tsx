import { AuthForm } from "@/components/AuthForm";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center pt-20 pb-16">
      <div className="mx-auto w-full max-w-md px-6">
        <AnimatedSection className="mb-8 text-center">
          <p className="section-subtitle">Join Us</p>
          <h1 className="font-display text-4xl text-cream">Create Account</h1>
          <div className="gold-line" />
          <p className="mt-4 text-sm text-cream/50">
            Register to book and manage your reservations. Email verification
            required.
          </p>
        </AnimatedSection>

        <div className="border border-gold/10 bg-charcoal-light/50 p-8">
          <AuthForm mode="register" />
        </div>
      </div>
    </div>
  );
}
