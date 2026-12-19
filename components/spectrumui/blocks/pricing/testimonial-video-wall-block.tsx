"use client";

import React, { useState } from "react";
import { Pause, Play, Quote, Sparkles, Volume2, VolumeX } from "lucide-react";

export type TestimonialVideoWallBlockVariant = "Spotlight" | "Grid";

export interface TestimonialVideoWallBlockProps {
  variant?: TestimonialVideoWallBlockVariant;
  className?: string;
}

const STORIES = [
  {
    id: "s1",
    name: "Elena Rostova",
    role: "VP Design Systems, Northstar",
    duration: "01:42",
    metric: "4.2x faster UI shipping",
    quote: "We replaced three fragmented component packages with one cohesive Velocity registry in two sprints.",
    accent: "from-violet-600 to-indigo-700",
  },
  {
    id: "s2",
    name: "Marcus Chen",
    role: "Staff Frontend Engineer, PulsePay",
    duration: "02:15",
    metric: "99.9 Lighthouse score",
    quote: "Standalone component exports meant zero bundle bloat and instant dark-mode parity across checkout.",
    accent: "from-emerald-600 to-teal-700",
  },
  {
    id: "s3",
    name: "Priya Nair",
    role: "Head of Product, Kestrel Cloud",
    duration: "01:18",
    metric: "38% higher onboarding completion",
    quote: "Interactive blocks gave our engineers production-ready flows instead of static Figma screenshots.",
    accent: "from-amber-600 to-orange-700",
  },
];

export function TestimonialVideoWallBlock({
  variant = "Spotlight",
  className = "",
}: TestimonialVideoWallBlockProps) {
  const [activeId, setActiveId] = useState(STORIES[0].id);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const active = STORIES.find((s) => s.id === activeId) ?? STORIES[0];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-600 dark:text-violet-400">
            <Sparkles className="h-3 w-3" />
            Customer Video Stories
          </span>
          <h3 className="mt-1.5 text-base font-semibold">Teams shipping faster with Velocity UI</h3>
        </div>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{variant} layout</span>
      </div>

      <div className={`grid gap-4 ${variant === "Spotlight" ? "lg:grid-cols-5" : "md:grid-cols-3"}`}>
        {variant === "Spotlight" ? (
          <>
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-white lg:col-span-3">
              <div className={`absolute inset-0 bg-gradient-to-br ${active.accent} opacity-35`} />
              <div className="relative flex h-full min-h-[210px] flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
                    {active.metric}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>

                <div className="my-4">
                  <Quote className="h-5 w-5 text-white/60" />
                  <p className="mt-2 text-sm font-medium leading-relaxed text-white/95">
                    "{active.quote}"
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-3">
                  <div>
                    <div className="text-xs font-semibold">{active.name}</div>
                    <div className="text-[11px] text-white/75">{active.role}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                  >
                    {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    {playing ? "Pause Reel" : `Play ${active.duration}`}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 lg:col-span-2">
              {STORIES.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => {
                    setActiveId(story.id);
                    setPlaying(true);
                  }}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    story.id === active.id
                      ? "border-violet-500 bg-violet-500/10"
                      : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>{story.name}</span>
                    <span className="text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
                      {story.duration}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{story.role}</div>
                  <div className="mt-2 text-[11px] font-medium text-violet-600 dark:text-violet-400">
                    {story.metric}
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          STORIES.map((story) => {
            const isSelected = story.id === active.id && playing;
            return (
              <div
                key={story.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-300">
                    {story.metric}
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    "{story.quote}"
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3 dark:border-zinc-800">
                  <div>
                    <div className="text-xs font-semibold">{story.name}</div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{story.duration}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(story.id);
                      setPlaying((p) => (story.id === active.id ? !p : true));
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                  >
                    {isSelected ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
