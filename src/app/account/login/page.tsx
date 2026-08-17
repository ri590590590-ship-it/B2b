"use client";

import { Suspense } from "react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const { error: signInError } = await signIn(email, password);

    if (signInError) {
      setError(signInError);
      setIsLoading(false);
      return;
    }

    const redirect = searchParams.get("redirect") || "/account/dashboard";
    router.push(redirect);
    router.refresh();
  };

  return (
    <div className="card-glass p-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Welcome Back</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Sign in to your account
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
        <div>
          <label className="input-label">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            placeholder="••••••••"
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
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm">
        <Link
          href="/account/reset-password"
          className="text-brand-600 hover:text-brand-700"
        >
          Forgot password?
        </Link>
      </div>

      <p className="mt-4 text-center text-sm text-neutral-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/account/signup"
          className="font-medium text-brand-600 hover:text-brand-700"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="container-custom flex min-h-[60vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <Suspense
          fallback={
            <div className="card-glass p-8 text-center">
              <div className="skeleton mx-auto h-8 w-48" />
              <div className="skeleton mt-4 h-10 w-full" />
              <div className="skeleton mt-3 h-10 w-full" />
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
