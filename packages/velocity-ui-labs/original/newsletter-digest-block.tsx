"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";

export type NewsletterDigestBlockVariant = "Split" | "Centered";

export interface NewsletterDigestBlockProps {
  variant?: NewsletterDigestBlockVariant;
  className?: string;
}

const TOPICS = ["UI Engineering", "Release Notes", "Design Tokens", "MCP & CLI"];

export function NewsletterDigestBlock({
  variant = "Split",
  className = "",
}: NewsletterDigestBlockProps) {
  const [email, setEmail] = useState("");
  const [frequency, setFrequency] = useState<"Weekly" | "Monthly">("Weekly");
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["UI Engineering", "Release Notes"]);
  const [subscribed, setSubscribed] = useState(false);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
  };

  return (
    <footer
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div
        className={`grid gap-6 ${
          variant === "Split" ? "lg:grid-cols-2 lg:items-center" : "mx-auto max-w-xl text-center"
        }`}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <Mail className="h-3 w-3" />
            Developer Digest
          </span>
          <h3 className="mt-2.5 text-base font-semibold">
            Stay ahead on new components, blocks & tokens
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Curated changelog summaries, accessible interaction patterns, and zero spam.
          </p>

          <div
            className={`mt-3 flex flex-wrap gap-1.5 ${
              variant === "Centered" ? "justify-center" : ""
            }`}
          >
            {TOPICS.map((topic) => {
              const active = selectedTopics.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => toggleTopic(topic)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
          {subscribed ? (
            <div className="flex items-center gap-2.5 py-3 text-left text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <div>
                <div className="font-semibold">Subscribed ({frequency})</div>
                <div className="text-zinc-500 dark:text-zinc-400">
                  Confirmation sent to {email} for {selectedTopics.length} topics.
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-left">
              <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>Cadence</span>
                <div className="inline-flex rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
                  {(["Weekly", "Monthly"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFrequency(item)}
                      className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                        frequency === item
                          ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                          : "text-zinc-500"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-9 flex-1 rounded-lg border border-zinc-200 bg-white px-3 text-xs outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
                />
                <button
                  type="submit"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <Send className="h-3.5 w-3.5" />
                  Subscribe
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
}
