"use client";

import React, { useMemo, useState } from "react";
import { Rocket, Sparkles, Tag, Wrench } from "lucide-react";

export type ChangelogReleaseFeedBlockVariant = "Timeline" | "Compact";

export interface ChangelogReleaseFeedBlockProps {
  variant?: ChangelogReleaseFeedBlockVariant;
  className?: string;
}

type ReleaseCategory = "All" | "Feature" | "Improvement" | "Fix";

const RELEASES = [
  {
    version: "v2.18.0",
    date: "Dec 14",
    category: "Feature" as const,
    title: "Streaming Edge Middleware & Webhooks v2",
    summary: "Added signed HMAC payload verification, automatic exponential backoff retries, and live delivery inspection.",
    highlights: ["HMAC-SHA256 signature headers", "30-day replayable event buffer"],
  },
  {
    version: "v2.17.4",
    date: "Dec 06",
    category: "Improvement" as const,
    title: "42% Faster Registry Tree-Shaking",
    summary: "Removed transitive path aliases so standalone components compile directly in Vite, Next.js, and Astro.",
    highlights: ["Zero @/ imports in original exports", "Smaller ESM chunk sizes"],
  },
  {
    version: "v2.17.1",
    date: "Nov 28",
    category: "Fix" as const,
    title: "Keyboard Focus Trap & Dark Mode Contrast",
    summary: "Resolved Escape-key restoration inside nested command palettes and improved WCAG AA contrast on muted badges.",
    highlights: ["Restores trigger focus on close", "WCAG 4.5:1 verified"],
  },
];

export function ChangelogReleaseFeedBlock({
  variant = "Timeline",
  className = "",
}: ChangelogReleaseFeedBlockProps) {
  const [filter, setFilter] = useState<ReleaseCategory>("All");
  const [expanded, setExpanded] = useState<string>("v2.18.0");

  const visible = useMemo(
    () => (filter === "All" ? RELEASES : RELEASES.filter((r) => r.category === filter)),
    [filter]
  );

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400">
            <Rocket className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Product Changelog</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Release notes, breaking changes, and SDK improvements
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["All", "Feature", "Improvement", "Fix"] as ReleaseCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                filter === cat
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {visible.map((release) => {
          const isOpen = expanded === release.version || variant === "Timeline";
          return (
            <div
              key={release.version}
              className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 transition dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                    <Tag className="h-3 w-3" />
                    {release.version}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      release.category === "Feature"
                        ? "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300"
                        : release.category === "Improvement"
                        ? "bg-sky-500/15 text-sky-600 dark:text-sky-300"
                        : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                    }`}
                  >
                    {release.category === "Feature" ? (
                      <Sparkles className="h-2.5 w-2.5" />
                    ) : (
                      <Wrench className="h-2.5 w-2.5" />
                    )}
                    {release.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">{release.date}</span>
                  {variant === "Compact" && (
                    <button
                      type="button"
                      onClick={() => setExpanded(expanded === release.version ? "" : release.version)}
                      className="text-xs font-medium text-fuchsia-600 hover:underline dark:text-fuchsia-400"
                    >
                      {isOpen ? "Hide" : "Details"}
                    </button>
                  )}
                </div>
              </div>

              <h4 className="mt-2 text-sm font-semibold">{release.title}</h4>
              {isOpen && (
                <>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {release.summary}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {release.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
