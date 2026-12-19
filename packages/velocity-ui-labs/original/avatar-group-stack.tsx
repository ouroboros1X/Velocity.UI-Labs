"use client";

import React, { useState } from "react";

export interface AvatarGroupStackProps {
  className?: string;
}

const MEMBERS = [
  { initials: "VK", name: "Vinayak K.", bg: "bg-indigo-600" },
  { initials: "ER", name: "Elena R.", bg: "bg-emerald-600" },
  { initials: "MC", name: "Marcus C.", bg: "bg-amber-600" },
  { initials: "PN", name: "Priya N.", bg: "bg-fuchsia-600" },
  { initials: "DB", name: "Devon B.", bg: "bg-sky-600" },
];

export function AvatarGroupStack({ className = "" }: AvatarGroupStackProps) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className={`inline-block text-xs ${className}`}>
      <div className="flex items-center -space-x-2">
        {MEMBERS.slice(0, 3).map((m) => (
          <div
            key={m.initials}
            title={m.name}
            className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white font-semibold text-white dark:border-zinc-950 ${m.bg}`}
          >
            {m.initials}
          </div>
        ))}
        <button
          type="button"
          onClick={() => setShowAll((s) => !s)}
          className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-zinc-200 font-semibold text-zinc-700 hover:bg-zinc-300 dark:border-zinc-950 dark:bg-zinc-800 dark:text-zinc-200"
        >
          +{MEMBERS.length - 3}
        </button>
      </div>

      {showAll && (
        <div className="mt-2 rounded-xl border border-zinc-200 bg-white p-2.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          {MEMBERS.map((m) => (
            <div key={m.initials} className="py-0.5 text-[11px] font-medium">
              {m.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
