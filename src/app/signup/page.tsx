"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) throw error;

      if (!data.user) {
        throw new Error("Signup failed");
      }

      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
      });
      const json = await res.json();
      if (!res.ok || !json.url) {
        throw new Error(json.error || "Failed to start checkout");
      }
      window.location.href = json.url as string;
    } catch (err: any) {
      setError(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900">
      <div className="w-full max-w-md rounded-3xl border border-sky-200 bg-white/90 p-6 shadow-[0_0_18px_rgba(56,189,248,0.25)] backdrop-blur-xl">
        <header className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-sky-500 shadow-[0_0_14px_rgba(56,189,248,0.5)]" />
            <span className="font-display text-lg tracking-tight">
              NewCo Leads
            </span>
          </Link>
          <h1 className="mt-4 font-display text-2xl text-slate-900">
            Create your account
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Start receiving daily CSVs of every new UK company.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5 text-sm">
            <label htmlFor="email" className="block text-slate-800">
              Work email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60"
            />
          </div>
          <div className="space-y-1.5 text-sm">
            <label htmlFor="password" className="block text-slate-800">
              Password
            </label>
            <input
              id="password"
              type="password"
              minLength={6}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/60"
            />
          </div>

          {error && (
            <p className="text-xs text-rose-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center rounded-full bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_14px_rgba(56,189,248,0.45)] transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Creating account..." : "Continue to checkout"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link
            href={`/login${searchParams.get("redirectedFrom") ? `?redirectedFrom=${encodeURIComponent(searchParams.get("redirectedFrom")!)}` : ""}`}
            className="text-sky-700 underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

