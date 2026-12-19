"use client";

import React, { useState } from "react";

export interface UserProfilePopoverProps {
  name?: string;
  handle?: string;
  bio?: string;
  className?: string;
}

export function UserProfilePopover({
  name = "Maya Rao",
  handle = "@mayarao",
  bio = "Design systems architect maintaining Velocity UI primitives and MCP schemas.",
  className = "",
}: UserProfilePopoverProps) {
  const [open, setOpen] = useState(true);
  const [following, setFollowing] = useState(false);

  return (
    <div className={`w-full max-w-xs space-y-2 text-xs ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
          MR
        </span>
        <div>
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</div>
          <div className="text-[11px] text-zinc-500">{handle}</div>
        </div>
      </button>

      {open && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</div>
              <div className="text-[11px] text-zinc-500">{handle}</div>
            </div>
            <button
              type="button"
              onClick={() => setFollowing((f) => !f)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                following
                  ? "border border-zinc-200 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                  : "bg-indigo-600 text-white"
              }`}
            >
              {following ? "Following" : "Follow"}
            </button>
          </div>
          <p className="mt-2.5 leading-relaxed text-zinc-600 dark:text-zinc-400">{bio}</p>
        </div>
      )}
    </div>
  );
}
