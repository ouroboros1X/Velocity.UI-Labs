"use client";

import React, { useMemo, useState } from "react";
import { LifeBuoy } from "lucide-react";

export type SupportTicketTriageBlockVariant = "Queue" | "Compact";

export interface SupportTicketTriageBlockProps {
  variant?: SupportTicketTriageBlockVariant;
  className?: string;
}

const INITIAL_TICKETS = [
  { id: "TK-812", subject: "SSO metadata XML upload fails", priority: "Urgent", status: "Open" },
  { id: "TK-809", subject: "Invoice tax ID missing on PDF", priority: "High", status: "In Progress" },
  { id: "TK-804", subject: "Dark mode token docs clarification", priority: "Normal", status: "Resolved" },
];

export function SupportTicketTriageBlock({
  variant = "Queue",
  className = "",
}: SupportTicketTriageBlockProps) {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [priorityFilter, setPriorityFilter] = useState("All");

  const visible = useMemo(
    () => (priorityFilter === "All" ? tickets : tickets.filter((t) => t.priority === priorityFilter)),
    [tickets, priorityFilter]
  );

  const cycleStatus = (id: string) => {
    const order = ["Open", "In Progress", "Resolved"];
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: order[(order.indexOf(t.status) + 1) % order.length] } : t
      )
    );
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <LifeBuoy className="h-4 w-4 text-amber-500" />
          <span>Support Ticket Triage ({variant})</span>
        </div>
        <div className="flex gap-1">
          {["All", "Urgent", "High", "Normal"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriorityFilter(p)}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium ${
                priorityFilter === p
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {visible.map((t) => (
          <div key={t.id} className="flex items-center justify-between gap-3 py-2.5 text-xs">
            <div>
              <div className="font-semibold">
                <span className="mr-2 font-mono text-zinc-400">{t.id}</span>
                {t.subject}
              </div>
              <div className="text-[11px] text-zinc-500">Priority: {t.priority}</div>
            </div>
            <button
              type="button"
              onClick={() => cycleStatus(t.id)}
              className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              {t.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
