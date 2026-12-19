"use client";

import React, { useMemo, useState } from "react";

export interface MentionUser {
  handle: string;
  role: string;
}

export interface MentionsInputProps {
  users?: MentionUser[];
  defaultValue?: string;
  className?: string;
}

const DEFAULT_USERS: MentionUser[] = [
  { handle: "aiden", role: "Design Systems" },
  { handle: "maya", role: "Frontend Lead" },
  { handle: "liam", role: "DX Engineer" },
  { handle: "sofia", role: "Product" },
];

export function MentionsInput({
  users = DEFAULT_USERS,
  defaultValue = "Assign review to @",
  className = "",
}: MentionsInputProps) {
  const [value, setValue] = useState(defaultValue);
  const [activeIdx, setActiveIdx] = useState(0);

  const match = value.match(/(?:^|\s)@([a-zA-Z0-9_]*)$/);
  const query = match ? match[1].toLowerCase() : null;

  const suggestions = useMemo(() => {
    if (query === null) return [];
    return users.filter((u) => u.handle.toLowerCase().includes(query) || u.role.toLowerCase().includes(query));
  }, [query, users]);

  const insertMention = (handle: string) => {
    setValue((prev) => prev.replace(/@([a-zA-Z0-9_]*)$/, `@${handle} `));
    setActiveIdx(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      insertMention(suggestions[activeIdx % suggestions.length].handle);
    }
  };

  return (
    <div className={`relative w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <label className="mb-1.5 block font-medium text-zinc-700 dark:text-zinc-300">
        Comment (type <code className="font-mono text-indigo-500">@</code> to mention)
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setActiveIdx(0);
        }}
        onKeyDown={handleKeyDown}
        className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 text-xs text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
      />
      {suggestions.length > 0 && (
        <div
          role="listbox"
          className="mt-2 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          {suggestions.map((u, idx) => (
            <button
              key={u.handle}
              type="button"
              role="option"
              aria-selected={idx === activeIdx}
              onClick={() => insertMention(u.handle)}
              className={`flex w-full items-center justify-between px-3 py-2 text-left transition ${
                idx === activeIdx ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" : "text-zinc-700 dark:text-zinc-300"
              }`}
            >
              <span className="font-mono font-medium">@{u.handle}</span>
              <span className="text-[11px] text-zinc-500">{u.role}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
