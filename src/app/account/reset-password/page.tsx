"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase is not configured. Set up environment variables to enable password reset.");
      setIsLoading(false);
      return;
    }
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/account/login`,
      }
    );

    if (resetError) {
      setError(resetError.message);
      setIsLoading(false);
      return;
    }

    setSuccess(true);
    setIsLoading(false);
  };

  if (success) {
    return (
      <div className="container-custom flex min-h-[60vh] items-center justify-center py-12">
        <div className="w-full max-w-md text-center">
          <div className="card-glass p-8">
            <h1 className="text-2xl font-bold text-neutral-900">
              Check Your Email
            </h1>
            <p className="mt-2 text-neutral-500">
              If an account exists with <strong>{email}</strong>, you will
              receive a password reset link.
            </p>
            <Link href="/account/login" className="btn-primary btn-md mt-6">
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom flex min-h-[60vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card-glass p-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-neutral-900">
              Reset Password
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Enter your email and we&apos;ll send you a reset link
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="input-label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@company.com"
                required
              />
            </div>

            {error && (
              <div className="rounded-lg bg-error-50 p-3 text-sm text-error-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary btn-md w-full"
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-500">
            Remember your password?{" "}
            <Link
              href="/account/login"
              className="font-medium text-brand-600 hover:text-brand-700"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
