"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Unable to sign in.");
        return;
      }
      window.location.assign("/admin");
    } catch {
      setError("Unable to reach the newsroom sign-in service.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-4 py-12">
      <section className="w-full max-w-md bg-white border border-[#E5E7EB] shadow-xl">
        <div className="h-1.5 bg-[#C59B27]" />
        <div className="bg-[#0B192C] px-8 py-8 text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
            THE BENGAL MERIDIAN
          </p>
          <h1 className="font-editorial text-3xl font-bold mt-2">
            Newsroom Login
          </h1>
          <p className="text-sm text-white/70 mt-2">
            Sign in to access the editorial desk.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1.5"
            >
              Email address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full px-3 py-2.5 border border-[#D1D5DB] text-sm focus:outline-none focus:border-[#0B192C]"
            />
          </div>
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full px-3 py-2.5 border border-[#D1D5DB] text-sm focus:outline-none focus:border-[#0B192C]"
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-4 py-3 bg-[#0B192C] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#152A47] disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign in to Newsroom"}
          </button>
          <Link
            href="/"
            className="block text-center text-xs text-[#6B7280] hover:text-[#0B192C]"
          >
            Return to the front page
          </Link>
        </form>
      </section>
    </main>
  );
}
