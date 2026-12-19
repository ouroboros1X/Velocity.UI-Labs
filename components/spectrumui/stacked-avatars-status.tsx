"use client";

import React, { useState } from "react";

export interface AvatarMember {
  initials: string;
  name: string;
  status: "online" | "busy" | "away";
  bg: string;
}

export interface StackedAvatarsStatusProps {
  members?: AvatarMember[];
  className?: string;
}

const DEFAULT_MEMBERS: AvatarMember[] = [
  { initials: "AK", name: "Aiden Kim", status: "online", bg: "bg-indigo-600" },
  { initials: "MR", name: "Maya Rao", status: "online", bg: "bg-emerald-600" },
  { initials: "LN", name: "Liam Ng", status: "busy", bg: "bg-amber-600" },
  { initials: "SP", name: "Sofia Patel", status: "away", bg: "bg-rose-600" },
];

export function StackedAvatarsStatus({
  members = DEFAULT_MEMBERS,
  className = "",
}: StackedAvatarsStatusProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className={`inline-flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center -space-x-2">
        {members.map((m) => (
          <button
            key={m.name}
            type="button"
            onMouseEnter={() => setHovered(m.name)}
            onMouseLeave={() => setHovered(null)}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white font-semibold text-white transition-transform hover:-translate-y-1 focus:outline-none dark:border-zinc-950 ${m.bg}`}
          >
            {m.initials}
            <span
              className={`absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-zinc-950 ${
                m.status === "online" ? "bg-emerald-400" : m.status === "busy" ? "bg-rose-500" : "bg-amber-400"
              }`}
            />
          </button>
        ))}
        <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-100 font-mono text-[11px] font-semibold text-zinc-700 dark:border-zinc-950 dark:bg-zinc-800 dark:text-zinc-300">
          +4
        </span>
      </div>
      <span className="text-[11px] text-zinc-500">{hovered ?? "4 active reviewers"}</span>
    </div>
  );
}
