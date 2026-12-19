"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, HelpCircle, Search } from "lucide-react";

export type FaqSearchAccordionBlockVariant = "Standard" | "Categorized";

export interface FaqSearchAccordionBlockProps {
  variant?: FaqSearchAccordionBlockVariant;
  className?: string;
}

const FAQS = [
  {
    id: "q1",
    topic: "Licensing",
    question: "Can I use Velocity UI components in commercial client projects?",
    answer: "Yes. All registry components are MIT-compatible and can be shipped in unlimited commercial apps, SaaS products, and client deliverables.",
  },
  {
    id: "q2",
    topic: "Installation",
    question: "Do components require a heavy runtime wrapper or provider?",
    answer: "No. Each component is self-contained with Tailwind CSS classes and standard React hooks so you can copy individual files or install via CLI.",
  },
  {
    id: "q3",
    topic: "Theming",
    question: "How does light and dark mode styling work out of the box?",
    answer: "Every component uses explicit dark: utility pairs and semantic neutral tokens so theme switching works immediately with next-themes or Tailwind class mode.",
  },
  {
    id: "q4",
    topic: "Billing",
    question: "Can I switch between monthly and annual seats mid-cycle?",
    answer: "Yes. Upgrades and seat adjustments are prorated automatically to the minute on your next invoice.",
  },
];

export function FaqSearchAccordionBlock({
  variant = "Standard",
  className = "",
}: FaqSearchAccordionBlockProps) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [openId, setOpenId] = useState<string>("q1");

  const topics = useMemo(() => ["All", ...Array.from(new Set(FAQS.map((f) => f.topic)))], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const topicOk = topic === "All" || item.topic === topic;
      const queryOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return topicOk && queryOk;
    });
  }, [query, topic]);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-col gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <HelpCircle className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Frequently Asked Questions</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Search licensing, theming, and billing answers
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="h-8 w-52 rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-3 text-xs outline-none focus:border-cyan-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </div>
      </div>

      {variant === "Categorized" && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                topic === t
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 space-y-2">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/60 dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold transition hover:bg-zinc-100/80 dark:hover:bg-zinc-900"
              >
                <span className="flex items-center gap-2">
                  <span className="rounded bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-medium text-cyan-600 dark:text-cyan-400">
                    {item.topic}
                  </span>
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-zinc-200 px-4 py-3 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
            No matching questions found for "{query}".
          </p>
        )}
      </div>
    </div>
  );
}
