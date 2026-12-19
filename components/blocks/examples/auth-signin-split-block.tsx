"use client";

import React, { useState } from "react";

export function AuthSigninSplitBlock({ variant = "Password" }: { variant?: string }) {
  const [mode, setMode] = useState<"password" | "magic">(variant === "Magic" ? "magic" : "password");
  const [email, setEmail] = useState("alex@velocity.ui");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Sign in to Velocity</h3>
          <p className="mt-0.5 text-zinc-500">Access your saved component collections</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode((m) => (m === "password" ? "magic" : "password"));
            setSubmitted(false);
          }}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
        >
          {mode === "password" ? "Use Magic Link" : "Use Password"}
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-4 space-y-3"
      >
        <div>
          <label className="mb-1 block font-medium text-zinc-700 dark:text-zinc-300">Work email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSubmitted(false);
            }}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </div>
        {mode === "password" && (
          <div>
            <label className="mb-1 block font-medium text-zinc-700 dark:text-zinc-300">Password</label>
            <input
              type="password"
              required
              defaultValue="••••••••••••"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </div>
        )}
        <button
          type="submit"
          className="w-full rounded-xl bg-zinc-950 py-2.5 font-semibold text-white hover:bg-zinc-800 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          {submitted ? (mode === "magic" ? `Link sent to ${email}` : "Signed in") : mode === "magic" ? "Send magic link" : "Continue"}
        </button>
      </form>
    </div>
  );
}

export function Demo({ variant = "Password" }: { variant?: string }) {
  return <AuthSigninSplitBlock variant={variant} />;
}

export default Demo;
