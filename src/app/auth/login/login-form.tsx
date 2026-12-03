"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function LoginForm({
  nextPath,
  disabled,
}: {
  nextPath?: string;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled || !isSupabaseConfigured()) return;
    setLoading(true);
    setMessage(null);
    setNotice(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, nextPath }),
      });
      const result = (await response.json()) as { error?: string; destination?: string };
      if (!response.ok || result.error) {
        setMessage(result.error ?? "Sign-in failed. Please try again.");
        return;
      }
      if (result.destination) {
        router.refresh();
        router.push(result.destination);
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function onForgotPassword() {
    if (disabled || !isSupabaseConfigured()) return;
    if (!email.trim()) {
      setMessage("Enter your email above, then click Forgot password.");
      return;
    }
    setResetLoading(true);
    setMessage(null);
    setNotice(null);
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = (await response.json()) as { error?: string; ok?: boolean };
      if (!response.ok || result.error) {
        setMessage(result.error ?? "Could not send reset email.");
        return;
      }
      setNotice("If that email exists, a reset link was sent. Check your inbox.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not send reset email.");
    } finally {
      setResetLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-[var(--space-5)] grid gap-[var(--space-5)]">
      <div>
        <label htmlFor="login-email" className="ci-auth__label">
          Work email
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={disabled}
          className="ci-auth__field"
        />
      </div>
      <div>
        <div className="ci-auth__label-row">
          <label htmlFor="login-password" className="ci-auth__label">
            Password
          </label>
          <button
            type="button"
            disabled={resetLoading || disabled}
            onClick={onForgotPassword}
            className="ci-auth__forgot"
          >
            {resetLoading ? "Sending…" : "Forgot password?"}
          </button>
        </div>
        <div className="relative">
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={disabled}
            className="ci-auth__field"
            style={{ paddingRight: "3.25rem" }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-[length:var(--small)] font-medium text-[color:var(--color-text-muted)] hover:text-[color:var(--novecy-navy)] disabled:opacity-50"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>
      {notice ? (
        <p className="m-0 text-sm text-[color:var(--novecy-navy)]" role="status">
          {notice}
        </p>
      ) : null}
      {message ? (
        <p className="m-0 text-sm text-red-700" role="alert">
          {message}
        </p>
      ) : null}
      <button type="submit" disabled={loading || disabled} className="ci-btn ci-btn--primary w-full disabled:opacity-60">
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
